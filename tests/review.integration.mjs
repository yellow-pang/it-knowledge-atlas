// 별도의 빈 테스트 DB와 테스트 서버에서만 실행한다.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import pg from 'pg';
import { getConcepts } from '../lib/concepts.ts';

const { TEST_DATABASE_URL, TEST_APP_URL, TEST_APP_ORIGIN, TEST_AUTH_USERNAME, TEST_AUTH_PASSWORD } = process.env;
if (!TEST_DATABASE_URL || !TEST_APP_URL || !TEST_AUTH_USERNAME || !TEST_AUTH_PASSWORD) {
  throw new Error('TEST_DATABASE_URL, TEST_APP_URL, TEST_AUTH_USERNAME, TEST_AUTH_PASSWORD가 필요합니다.');
}

const dbUrl = new URL(TEST_DATABASE_URL);
const appUrl = new URL(TEST_APP_URL);
const origin = new URL(TEST_APP_ORIGIN ?? appUrl.origin);
const loopbackHosts = ['localhost', '127.0.0.1'];
if (!['postgres:', 'postgresql:'].includes(dbUrl.protocol)
  || !loopbackHosts.includes(dbUrl.hostname) || dbUrl.pathname !== '/atlas_test'
  || dbUrl.search || dbUrl.hash) {
  throw new Error('로컬 atlas_test 전용 DB만 허용합니다.');
}
for (const url of [appUrl, origin]) {
  if (!loopbackHosts.includes(url.hostname) || !['http:', 'https:'].includes(url.protocol)) {
    throw new Error('로컬 테스트 서버와 Origin만 허용합니다.');
  }
}

const pool = new pg.Pool({ connectionString: dbUrl.href });
let sessionCookie;
after(() => pool.end());

function post(path, body, { requestOrigin = origin.origin, cookie } = {}) {
  const headers = { 'Content-Type': 'application/json', Origin: requestOrigin };
  if (cookie) headers.Cookie = cookie;
  return fetch(new URL(path, appUrl), { method: 'POST', headers, body: JSON.stringify(body), redirect: 'manual' });
}

function sendReview(id, conceptId, rating, options = { cookie: sessionCookie }) {
  return post('/api/reviews', { id, conceptId, rating }, options);
}

const get = path => fetch(new URL(path, appUrl), { headers: { Cookie: sessionCookie } });

async function readPage(path) {
  const response = await fetch(new URL(path, appUrl), { headers: { Cookie: sessionCookie }, redirect: 'manual' });
  assert.equal(response.status, 200, path);
  return response.text();
}

async function reviewSnapshot(concept) {
  const state = await pool.query(
    `SELECT concept_id, first_reviewed_at, last_reviewed_at, next_review_date::text, rule_version
     FROM learning_state WHERE concept_id = $1`,
    [concept],
  );
  const events = await pool.query(
    `SELECT id, concept_id, rating, reviewed_at, next_review_date::text, rule_version
     FROM review_event WHERE concept_id = $1 ORDER BY id`,
    [concept],
  );
  return { state: state.rows, events: events.rows };
}

before(async () => {
  const { rows: [db] } = await pool.query(`
    SELECT current_database() = 'atlas_test'
      AND to_regclass('public.auth_attempt') IS NOT NULL
      AND to_regclass('public.auth_session') IS NOT NULL
      AND to_regclass('public.learning_state') IS NOT NULL
      AND to_regclass('public.review_event') IS NOT NULL AS migrated
  `);
  assert.equal(db.migrated, true, 'atlas_test에 인증과 복습 마이그레이션이 적용되어야 합니다.');

  const response = await post('/api/auth/login', { username: TEST_AUTH_USERNAME, password: TEST_AUTH_PASSWORD });
  assert.equal(response.status, 200, '테스트 계정 로그인');
  const setCookie = response.headers.getSetCookie().find((value) => value.startsWith('atlas_session='));
  assert.ok(setCookie, '로그인 응답에 세션 쿠키가 있어야 합니다.');
  const [cookie, ...attributes] = setCookie.split(';').map((part) => part.trim());
  const cookieAttributes = attributes.map((value) => value.toLowerCase());
  assert.ok(cookieAttributes.includes('httponly'));
  assert.ok(cookieAttributes.includes('samesite=lax'));
  if (origin.protocol === 'https:') assert.ok(cookieAttributes.includes('secure'));

  const token = cookie.slice('atlas_session='.length);
  const tokenHash = createHash('sha256').update(token).digest('hex');
  const { rows: [session] } = await pool.query(
    'SELECT EXISTS(SELECT 1 FROM public.auth_session WHERE token_hash = $1) AS stored',
    [tokenHash],
  );
  assert.equal(session.stored, true, '테스트 서버의 로그인 세션이 atlas_test에 저장되어야 합니다.');

  // Node fetch에는 쿠키 저장소가 없어 로그인에서 받은 세션을 직접 전달한다.
  sessionCookie = cookie;
});

test('잘못된 Origin과 미인증 요청은 복습을 저장할 수 없다', async () => {
  const id = randomUUID();
  const concept = 'transaction';
  const before = await reviewSnapshot(concept);
  assert.equal((await sendReview(id, concept, 'again', {
    requestOrigin: 'https://wrong-origin.invalid',
    cookie: sessionCookie,
  })).status, 403);
  assert.equal((await sendReview(id, concept, 'again', {})).status, 401);
  assert.deepEqual(await reviewSnapshot(concept), before);
});

test('첫 평가, 재평가, 멱등성, 원자성과 화면', async () => {
  const concept = 'transaction';
  const before = await reviewSnapshot(concept);
  const id = randomUUID();
  const first = await sendReview(id, concept, 'again');
  assert.equal(first.status, 200);
  const firstResult = await first.json();
  const afterFirst = await reviewSnapshot(concept);
  assert.equal(afterFirst.state[0].next_review_date, firstResult.nextReviewDate);
  assert.equal(afterFirst.events.length, before.events.length + 1);

  const replay = await sendReview(id, concept, 'again');
  assert.equal(replay.status, 200);
  assert.deepEqual(await replay.json(), firstResult);
  assert.equal((await sendReview(id, concept, 'hard')).status, 409);
  assert.equal((await sendReview(randomUUID(), 'does-not-exist', 'again')).status, 404);
  assert.equal((await sendReview(randomUUID(), concept, 'invalid')).status, 400);
  assert.deepEqual(await reviewSnapshot(concept), afterFirst);

  const second = await sendReview(randomUUID(), concept, 'remembered');
  assert.equal(second.status, 200);
  const next = (await second.json()).nextReviewDate;
  const afterSecond = await reviewSnapshot(concept);
  const [state] = afterSecond.state;
  assert.equal(state.next_review_date, next);
  assert.equal(state.rule_version, 'fixed-1-3-7-v1');
  assert.deepEqual(state.first_reviewed_at, afterFirst.state[0].first_reviewed_at);
  assert.equal(afterSecond.events.length, afterFirst.events.length + 1);

  const failedId = randomUUID();
  await pool.query(`
    CREATE FUNCTION atlas_test_reject_state() RETURNS trigger LANGUAGE plpgsql AS $$
    BEGIN RAISE EXCEPTION 'test failure'; END
    $$;
    CREATE TRIGGER atlas_test_reject_state BEFORE INSERT OR UPDATE ON learning_state
    FOR EACH ROW EXECUTE FUNCTION atlas_test_reject_state();
  `);
  try {
    assert.equal((await sendReview(failedId, concept, 'hard')).status, 503);
  } finally {
    await pool.query('DROP TRIGGER atlas_test_reject_state ON learning_state; DROP FUNCTION atlas_test_reject_state()');
  }
  assert.deepEqual(await reviewSnapshot(concept), afterSecond);
  const retry = await sendReview(failedId, concept, 'hard');
  assert.equal(retry.status, 200);
  const recovered = await reviewSnapshot(concept);
  assert.equal(recovered.events.length, afterSecond.events.length + 1);
  assert.ok(recovered.events.some((event) => event.id === failedId));
  assert.equal(recovered.state[0].next_review_date, (await retry.json()).nextReviewDate);

  const page = await readPage('/');
  assert.match(page, /오늘의 복습/);
  assert.match(page, /새로운 학습/);
  assert.match(page, /학습 현황/);
  const detail = await readPage(`/concepts/${concept}`);
  assert.match(detail, /생각한 뒤 핵심 내용 확인하기/);
  assert.match(detail, /기억 상태를 평가해 주세요/);
});

test('경로에서 시험 연계와 연결된 개념을 열어도 복습 이력과 예정일이 유지된다', async () => {
  const concept = 'isolation-level';
  assert.equal((await sendReview(randomUUID(), concept, 'remembered')).status, 200);
  const before = await reviewSnapshot(concept);
  const detail = await readPage(`/concepts/${concept}`);
  const lesson = await readPage(`/path?concept=${concept}&domain=database`);
  const selected = getConcepts().find(item => item.id === concept);
  assert.ok(lesson.includes(selected.definition));
  assert.match(detail, /2023-01-01/);
  assert.match(detail, /2027-01-01/);
  assert.match(detail, /im-2027-dbms-distributed-files|DBMS과 분산파일처리/);
  assert.match(detail, /3교시/);
  assert.match(detail, /4번/);
  const graph = await (await get(`/api/reading?view=graph&id=${concept}`)).json();
  const neighbor = graph.links[0].target.id;
  const reading = await (await get(`/api/reading?view=path&id=${neighbor}`)).json();
  assert.equal(reading.id, neighbor);
  assert.deepEqual(await reviewSnapshot(concept), before);
});

test('문항별 답안 저장, 개정 뒤 재전송, 이전 답안 열람이 복습 일정과 분리된다', async () => {
  const attempt = {
    id: randomUUID(), conceptId: 'transaction', taskId: 'recall',
    outline: '첫 목차', keywords: '', body: '', improvement: '', checks: ['structure'],
  };
  const concept = getConcepts().find(({ id }) => id === attempt.conceptId);
  assert.ok(concept);
  const prompt = { kind: 'recall', title: '일반 회상 과제', question: concept.recall.question };
  const previousPrompt = { ...prompt, question: '개정 전 문항의 합성 질문' };
  const revision = (value) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
  const current = { ...attempt, taskRevision: revision(prompt) };
  const previous = { ...attempt, id: randomUUID(), taskRevision: revision(previousPrompt) };
  const before = await reviewSnapshot(attempt.conceptId);
  const save = (body) => post('/api/practice', body, { cookie: sessionCookie });

  const [first, repeated] = await Promise.all([save(current), save(current)]);
  assert.equal(first.status, 200);
  assert.equal(repeated.status, 200);
  assert.deepEqual(await repeated.json(), await first.json());
  assert.equal((await save({ ...current, outline: '수정한 목차' })).status, 409);
  assert.equal((await save(attempt)).status, 409);
  assert.equal((await save({ ...current, id: randomUUID(), outline: '두 번째 목차' })).status, 200);

  const stale = await save(previous);
  assert.equal(stale.status, 409);
  assert.match((await stale.json()).error, /문항이 바뀌었습니다/);
  const stored = await pool.query('SELECT outline, task_snapshot FROM practice_attempt WHERE id=$1', [attempt.id]);
  assert.deepEqual(stored.rows, [{ outline: attempt.outline, task_snapshot: { ...prompt, revision: current.taskRevision } }]);

  // Mimic a request committed before its question was revised. The retry retains the old snapshot and date.
  const { rows: [oldRow] } = await pool.query(
    `INSERT INTO practice_attempt (id, concept_id, task_id, outline, keywords, body, improvement, checks, task_snapshot)
     VALUES ($1, $2, $3, $4, '', '', '', $5, $6) RETURNING submitted_at`,
    [previous.id, attempt.conceptId, attempt.taskId, attempt.outline, attempt.checks, { ...previousPrompt, revision: previous.taskRevision }],
  );
  const oldRetry = await save(previous);
  assert.equal(oldRetry.status, 200);
  assert.deepEqual(await oldRetry.json(), { submittedAt: oldRow.submitted_at.toISOString() });

  const legacy = { ...attempt, id: randomUUID(), outline: '버전 미상 목차' };
  const legacySave = await save(legacy);
  assert.equal(legacySave.status, 200);
  assert.deepEqual(await (await save(legacy)).json(), await legacySave.json());
  assert.deepEqual((await pool.query('SELECT task_snapshot FROM practice_attempt WHERE id=$1', [legacy.id])).rows, [
    { task_snapshot: null },
  ]);
  const path = '/api/practice?concept=transaction';
  assert.equal((await fetch(new URL(path, appUrl))).status, 401);
  assert.deepEqual(await (await get(path)).json(), [{ id: 'recall', title: prompt.title }]);
  const task = path + '&task=recall';
  const attempts = await (await get(task)).json();
  assert.equal(attempts.length, 4);
  assert.ok(attempts.every(item => !('outline' in item) && !('body' in item)));
  assert.equal(attempts.find(item => item.id === legacy.id).revision, null);
  assert.equal(attempts.find(item => item.id === previous.id).revision, previous.taskRevision);
  assert.equal((await (await get(task + '&id=' + legacy.id)).json()).outline, legacy.outline);
  assert.equal((await get(task.replace('transaction', 'udp') + '&id=' + legacy.id)).status, 404);
  assert.equal((await get(task.replace('recall', 'other') + '&id=' + legacy.id)).status, 404);
  assert.ok(!(await readPage('/practice?concept=transaction')).includes(legacy.outline));
  assert.deepEqual(await reviewSnapshot(attempt.conceptId), before);
});

test('노트 재전송·수정 충돌과 승인본 교체 후에도 가져온 원문과 승인 버전을 구별한다', async () => {
  const id = randomUUID();
  const original = { name: 'example.md', section: '예제', text: '# 예제\n첫 본문\n# 둘째\n둘째 본문' };
  const draft = {
    title: '합성 노트', body: '첫 본문', domains: 'database', conceptIds: ['transaction'],
    conceptId: 'sample-' + id, definition: '예제 정의', summary: '예제 요약',
    recallQuestion: '예제 질문', recallAnswer: '예제 핵심', aiAssistance: '합성 자료',
    sources: [{ title: '자료', url: 'https://example.org/', checked: '2026-01-01', scope: '예시' }],
  };
  const send = (data) => post('/api/notes', { id, ...data }, { cookie: sessionCookie });
  const file = (path) => fetch(new URL(`/api/notes/${id}/${path}`, appUrl), { headers: { Cookie: sessionCookie } });
  async function approve(revision) {
    const response = await send({ action: 'preview', revision });
    assert.equal(response.status, 200);
    const { preview } = await response.json();
    const approved = await send({ action: 'approve', revision, requestId: randomUUID(), confirmed: true, digest: preview.digest });
    assert.equal(approved.status, 200);
    const { note } = await approved.json();
    assert.equal(note.approval.sha256, createHash('sha256').update(preview.markdown).digest('hex'));
    const download = await file(`approved?revision=${revision}`);
    assert.equal(download.status, 200);
    assert.equal(await download.text(), preview.markdown);
  }

  const create = { action: 'save', requestId: randomUUID(), revision: 0, draft, original };
  const first = await send(create);
  assert.equal(first.status, 200);
  assert.deepEqual(await (await send(create)).json(), await first.json());
  assert.equal((await send({ ...create, draft: { ...draft, body: '다른 본문' } })).status, 409);
  await approve(1);
  const edit = { action: 'save', requestId: randomUUID(), revision: 1, draft: { ...draft, body: '수정한 본문' } };
  assert.equal((await send(edit)).status, 200);
  assert.equal((await send({ ...edit, requestId: randomUUID() })).status, 409);
  assert.equal((await file('approved?revision=2')).status, 404);
  await approve(2);
  assert.equal((await file('approved?revision=1')).status, 409);
  assert.equal((await file('approved')).status, 400);
  assert.equal(await (await file('original')).text(), original.text);
});

test('최초 응답과 후속 조회는 화면에서 쓸 자료만 포함한다', async () => {
  const unrelated = getConcepts().find(c => c.id === 'udp');
  for (const path of ['/', '/path?concept=mvcc', '/concepts/mvcc', '/practice', '/notes']) {
    const page = await readPage(path);
    assert.ok(!page.includes(unrelated.definition), path);
    assert.ok(!page.includes(unrelated.body.split('\n')[0]), path);
  }
  for (const path of ['/api/chapters?domain=network', '/api/catalog?list=all', '/api/reading?id=udp&view=connections', '/api/reading?id=udp&view=graph']) {
    assert.equal((await fetch(new URL(path, appUrl))).status, 401);
    assert.match((await get(path)).headers.get('cache-control'), /no-store/);
  }
  assert.equal((await get('/api/chapters?domain=nonexistent')).status, 404);
  assert.equal((await get('/api/reading?view=graph&id=nonexistent')).status, 404);
  assert.equal((await get('/api/catalog?list=all&offset=-1')).status, 400);
  const practice = await readPage('/practice?concept=udp');
  assert.ok(!practice.includes(unrelated.body.split('\n')[0]));
  const chapter = await (await get('/api/chapters?domain=network')).json();
  assert.ok(chapter.steps.some(step => step.id === 'udp'));
  assert.ok(chapter.steps.every(step => !('body' in step) && !('recall' in step)));
  const reading = await (await get('/api/reading?id=udp&view=connections')).json();
  assert.equal(reading.body, unrelated.body);
  assert.ok(!('recall' in reading));
  const graph = await (await get('/api/reading?id=udp&view=graph')).json();
  assert.deepEqual(Object.keys(graph).sort(), ['domains', 'edges', 'id', 'links', 'name']);
  assert.ok(!('edges' in reading));
  assert.deepEqual(graph.links, reading.links);
  assert.ok(graph.links.find(link => link.target.id === 'tcp').relations.includes('compare-out'));
  for (const { target } of graph.links) {
    assert.deepEqual(Object.keys(target).sort(), ['domains', 'id', 'name']);
  }
  const first = await (await get('/api/catalog?list=all')).json();
  const second = await (await get('/api/catalog?list=all&offset=20')).json();
  assert.equal(first.total, getConcepts().length);
  assert.equal(first.items.length, 20);
  assert.equal(new Set([...first.items, ...second.items].map(item => item.id)).size, 40);
});

test('검색은 세션을 확인하고 페이지별 발췌와 근거만 반환한다', async () => {
  const search = (query, offset = 0) => post('/api/search', { query, offset }, { cookie: sessionCookie });
  assert.equal((await post('/api/search', { query: '검색', offset: 0 })).status, 401);
  assert.equal((await search(' ', 0)).status, 400);
  assert.equal((await search('검색', -1)).status, 400);
  const result = await search('Read  Committed');
  assert.equal(result.status, 200);
  assert.match(result.headers.get('cache-control'), /no-store/);
  const match = (await result.json()).items.find(({ concept }) => concept.id === 'isolation-level');
  assert.ok(match.concept.examSources.length);
  assert.ok(!('body' in match.concept) && !('recall' in match.concept));
  assert.match(match.excerpt, /Read Committed/i);
  const first = await (await search('다')).json();
  assert.equal(first.items.length, 20);
  assert.ok(first.total > first.items.length);
  const second = await (await search('다', 20)).json();
  assert.equal(new Set([...first.items, ...second.items].map(item => item.concept.id)).size, 40);
});

test('노트 목록은 최신순으로 본문 없이 20개씩 내려준다', async () => {
  assert.equal((await fetch(new URL('/api/notes', appUrl))).status, 401);
  assert.equal((await get('/api/notes?offset=-1')).status, 400);
  await pool.query(`INSERT INTO study_note (id, draft, updated_at)
    SELECT gen_random_uuid(), jsonb_build_object('title', '합성 노트 ' || n, 'body', '합성 본문'),
      '2000-01-01'::date + n FROM generate_series(1, 21) n`);
  const first = await (await get('/api/notes')).json();
  const last = await (await get('/api/notes?offset=20')).json();
  assert.equal(first.items.length, 20);
  assert.ok(first.more && !last.more);
  const items = [...first.items, ...last.items];
  assert.equal(new Set(items.map(item => item.id)).size, items.length);
  assert.ok(items.every(item => !('draft' in item) && !('approval' in item) && !('body' in item)));
  assert.equal(last.items.at(-1).title, '합성 노트 1');
});

test('오늘 복습은 교재 밖의 개념과 추천 한 편을 빼고 과거 평가 이력은 보존한다', async () => {
  const ids = getConcepts().map(c => c.id).filter(id => !['transaction', 'isolation-level'].includes(id)).sort().slice(0, 23);
  await pool.query(`INSERT INTO learning_state
    SELECT id, now(), now(), '2000-01-01', 'test' FROM unnest($1::text[]) id`, [['absent', ...ids]]);
  const first = await (await get('/api/catalog?list=due')).json();
  const last = await (await get('/api/catalog?list=due&offset=20')).json();
  assert.match(await readPage('/'), /오늘의 복습[\s\S]*?23/);
  assert.equal(first.items.length, 20);
  assert.deepEqual([...first.items, ...last.items].map(item => item.id), ids.slice(1));

  await pool.query(`INSERT INTO review_event
    SELECT gen_random_uuid(), 'archive-' || n, 'again', '2000-01-01 00:00+09'::timestamptz + n * interval '1 minute',
      '2000-01-02', 'test' FROM generate_series(1, 21) n`);
  // 같은 화면의 최근 8건과 구분해 선택한 날의 목록만 확인한다.
  const day = async offset => {
    const page = await readPage('/history?date=2000-01-01&offset=' + offset);
    const section = page.match(/<section id="day"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section);
    return section.match(/archive-\d+/g);
  };
  assert.deepEqual(await day(0), Array.from({ length: 20 }, (_, index) => 'archive-' + (21 - index)));
  assert.deepEqual(await day(20), ['archive-1']);
});
