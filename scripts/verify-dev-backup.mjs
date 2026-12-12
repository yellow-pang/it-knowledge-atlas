import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { randomBytes, scryptSync } from "node:crypto";
import { once } from "node:events";
import { cp, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const image = "postgres:16.11-alpine";
const sourceDb = "atlas_backup_source";
const restoredDb = "atlas_backup_restored";
const damagedDb = "atlas_backup_damaged";
const dueDate = "2025-01-06";
const subprocessEnv = { PATH: process.env.PATH };
const dockerEnv = { ...subprocessEnv, HOME: process.env.HOME };
const interrupt = new AbortController();
const containers = [];
let dockerHost;
let app;
let appDirectory;

function command(file, args, options = {}) {
  return spawnSync(file, args, {
    cwd: root, env: subprocessEnv, detached: true, timeout: 60_000, maxBuffer: 8 * 1024 * 1024, ...options,
  });
}

function success({ status, stdout }, message) {
  if (status !== 0) throw new Error(message);
  return stdout;
}

function docker(args, { env, input } = {}) {
  return command("docker", ["--host", dockerHost, ...args], { env: { ...dockerEnv, ...env }, input });
}

async function startDatabase(label) {
  interrupt.signal.throwIfAborted();
  const user = `atlas_${randomBytes(8).toString("hex")}`;
  const password = randomBytes(24).toString("hex");
  const id = success(docker([
    "create", "--rm", "--publish", "127.0.0.1::5432", "--volume", "/var/lib/postgresql/data",
    "--env", "POSTGRES_USER", "--env", "POSTGRES_PASSWORD", "--env", "POSTGRES_DB=postgres", image,
  ], { env: { POSTGRES_USER: user, POSTGRES_PASSWORD: password } }), `${label} 컨테이너 생성 실패`).toString().trim();
  assert.match(id, /^[a-f0-9]{64}$/, "생성한 컨테이너 ID를 확인할 수 없습니다.");
  containers.push(id);
  success(docker(["start", id]), `${label} 컨테이너 시작 실패`);
  const address = success(docker(["port", id, "5432/tcp"]), `${label} 포트 조회 실패`).toString().trim();
  const port = /^127\.0\.0\.1:(\d+)$/.exec(address)?.[1];
  if (!port) throw new Error(`${label} 루프백 포트를 확인할 수 없습니다.`);

  const db = { id, user, password, port };
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (pgCommand(db, "pg_isready", "postgres", []).status === 0) return db;
    await delay(250, undefined, { signal: interrupt.signal });
  }
  throw new Error(`${label} PostgreSQL 시작 시간 초과`);
}

function databaseUrl({ user, password, port }, name) {
  return `postgresql://${user}:${password}@127.0.0.1:${port}/${name}`;
}

function pgCommand(db, tool, name, args, input) {
  return docker([
    "exec", "--interactive", "--env", "PGPASSWORD", "--env", "LC_ALL=C", db.id, tool,
    "--host", "127.0.0.1", "--username", db.user, "--dbname", name, ...args,
  ], { env: { PGPASSWORD: db.password }, input });
}

function createDatabase(db, name) {
  const result = docker([
    "exec", "--env", "PGPASSWORD", "--env", "LC_ALL=C", db.id, "createdb",
    "--host", "127.0.0.1", "--username", db.user, "--maintenance-db", "postgres", name,
  ], { env: { PGPASSWORD: db.password } });
  if (result.status === 1 && result.stderr.toString().includes(`database "${name}" already exists`)) {
    throw new Error("복원 대상 DB가 이미 있습니다.");
  }
  success(result, "새 DB 생성 실패");
}

function sql(db, name, statement) {
  return success(pgCommand(db, "psql", name, [
    "--no-psqlrc", "--quiet", "--tuples-only", "--no-align", "--set", "ON_ERROR_STOP=1", "--command", statement,
  ]), "검증용 SQL 실행 실패").toString().trim();
}

const noteId = "00000000-0000-4000-8000-000000000003";

function seed(db) {
  sql(db, sourceDb, `
    BEGIN;
    INSERT INTO review_event (id, concept_id, rating, reviewed_at, next_review_date, rule_version)
    VALUES
      ('00000000-0000-4000-8000-000000000001', 'transaction', 'again', '2025-01-01T03:00:00Z', '2025-01-02', 'fixed-1-3-7-v1'),
      ('00000000-0000-4000-8000-000000000002', 'transaction', 'hard', '2025-01-03T03:00:00Z', '${dueDate}', 'fixed-1-3-7-v1');
    INSERT INTO learning_state (concept_id, first_reviewed_at, last_reviewed_at, next_review_date, rule_version)
    VALUES ('transaction', '2025-01-01T03:00:00Z', '2025-01-03T03:00:00Z', '${dueDate}', 'fixed-1-3-7-v1');
    INSERT INTO study_note_original (id, filename, markdown)
    VALUES (repeat('a', 64), 'example.md', '가져온 전체 원문');
    INSERT INTO study_note (id, draft, original_id, original_section, approval)
    VALUES ('${noteId}', '{"title":"보존할 초안","body":"선택한 부분","conceptIds":["transaction"],
      "domains":"database","sources":[],"conceptId":"example","definition":"","summary":"",
      "recallQuestion":"","recallAnswer":"","aiAssistance":""}', repeat('a', 64), '부분',
      '{"filename":"example.md","markdown":"승인 당시의 본문","approvedAt":"2025-01-02T00:00:00Z"}');
    INSERT INTO study_note_operation (id, fingerprint, result)
    VALUES (gen_random_uuid(), repeat('b', 64), jsonb_build_object('id', '${noteId}', 'revision', 1));
    INSERT INTO practice_attempt (id, concept_id, task_id, outline, keywords, body, improvement, checks)
    VALUES (gen_random_uuid(), 'transaction', 'recall', '복원한 목차', '', '', '', ARRAY['structure']);
    INSERT INTO practice_attempt (id, concept_id, task_id, outline, keywords, body, improvement, checks, task_snapshot)
    VALUES (gen_random_uuid(), 'transaction', 'recall', '개정 전 답안', '', '', '', '{}',
      jsonb_build_object('kind', 'recall', 'title', '일반 회상 과제', 'question', '저장할 때 본 질문', 'revision', repeat('c', 64)));
    COMMIT;
  `);
}

function snapshot(db, name) {
  return JSON.parse(sql(db, name, `
    SELECT jsonb_build_object(
      'events', (SELECT coalesce(jsonb_agg(r ORDER BY reviewed_at, id), '[]') FROM review_event r),
      'states', (SELECT coalesce(jsonb_agg(s ORDER BY concept_id), '[]') FROM learning_state s),
      'notes', (SELECT jsonb_agg(n ORDER BY id) FROM study_note n),
      'originals', (SELECT jsonb_agg(o ORDER BY id) FROM study_note_original o),
      'operations', (SELECT jsonb_agg(op ORDER BY id) FROM study_note_operation op),
      'attempts', (SELECT jsonb_agg(a ORDER BY id) FROM practice_attempt a),
      'migrations', (SELECT coalesce(jsonb_agg(m ORDER BY id), '[]') FROM pgmigrations m)
    );
  `));
}

function restore(db, name, archive) {
  createDatabase(db, name);
  const result = pgCommand(db, "pg_restore", name, ["--single-transaction", "--no-owner", "--no-acl"], archive);
  if (result.status === 1 && /could not read|end of file/i.test(result.stderr.toString())) {
    throw new Error("잘린 덤프 읽기 실패");
  }
  success(result, "덤프 복원 실패");
}

async function verifyApp(db) {
  appDirectory = await mkdtemp(join(tmpdir(), "atlas-backup-app-"));
  for (const path of ["app", "lib", "content", "next.config.ts", "postcss.config.mjs", "package.json", "tsconfig.json"]) {
    await cp(join(root, path), join(appDirectory, path), { recursive: true });
  }
  await symlink(join(root, "node_modules"), join(appDirectory, "node_modules"), "dir");

  const username = "atlas-backup-check";
  const password = randomBytes(24).toString("hex");
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, 64);
  const env = {
    ...subprocessEnv, DATABASE_URL: databaseUrl(db, restoredDb), NEXT_TELEMETRY_DISABLED: "1",
    AUTH_USERNAME: username, AUTH_PASSWORD_HASH: `scrypt:${salt.toString("hex")}:${hash.toString("hex")}`,
  };
  // Next 앱을 별도 프로세스에서 실행해 포트 선점 경쟁 없이 정확한 로그인 Origin을 설정한다.
  const server = `
    import { once } from "node:events";
    import { createServer } from "node:http";
    import next from "next";
    const hostname = "127.0.0.1";
    const server = createServer();
    server.listen(0, hostname);
    await once(server, "listening");
    const { port } = server.address();
    process.env.APP_ORIGIN = "http://" + hostname + ":" + port;
    const app = next({ dev: true, webpack: true, hostname, port, httpServer: server });
    await app.prepare();
    server.on("request", app.getRequestHandler());
    process.send(port);
  `;
  interrupt.signal.throwIfAborted();
  // 동적 경로를 컴파일하는 Next.js의 자식 프로세스가 --eval 실행 인자를 물려받지 않게 한다.
  const entry = join(appDirectory, "verify-server.mjs");
  await writeFile(entry, server);
  app = spawn(process.execPath, [entry], {
    cwd: appDirectory, env, detached: true, stdio: ["ignore", "ignore", "ignore", "ipc"],
  });
  const startupSignal = AbortSignal.any([interrupt.signal, AbortSignal.timeout(60_000)]);
  const port = await Promise.race([
    once(app, "message", { signal: startupSignal }).then(([value]) => value),
    once(app, "exit", { signal: startupSignal }).then(() => { throw new Error("복원 검증 앱 시작 실패"); }),
  ]);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("복원 검증 앱 포트 확인 실패");
  const origin = `http://127.0.0.1:${port}`;
  const request = (path, options) => fetch(origin + path, {
    redirect: "manual", signal: AbortSignal.any([interrupt.signal, AbortSignal.timeout(45_000)]), ...options,
  });
  const login = await request("/api/auth/login", {
    method: "POST", headers: { "Content-Type": "application/json", Origin: origin },
    body: JSON.stringify({ username, password }),
  });
  assert.equal(login.status, 200, "복원 DB 로그인 실패");
  const cookie = /^atlas_session=[a-f0-9]{64}(?=;)/.exec(login.headers.get("set-cookie") ?? "")?.[0];
  if (!cookie) throw new Error("복원 DB 로그인 세션 확인 실패");
  await login.body?.cancel();

  const home = await request("/", { headers: { Cookie: cookie } });
  assert.equal(home.status, 200, "복원 DB 홈 조회 실패");
  const html = (await home.text()).replaceAll("<!-- -->", "");
  const cards = html.matchAll(/<a\b[^>]*href="\/practice\?concept=transaction"[^>]*>([\s\S]*?)<\/a>/g);
  assert.ok(Array.from(cards).some(([, card]) => card.includes(`복습 예정일: ${dueDate}`)), "트랜잭션 복습 예정일 표시 실패");
  assert.match(html, /학습 시작 1개/, "홈 학습 시작 1개 표시 실패");

  for (const [path, expected] of [
    [`/api/notes/${noteId}/original`, "가져온 전체 원문"],
    [`/api/notes/${noteId}/approved?revision=1`, "승인 당시의 본문"],
  ]) {
    const file = await request(path, { headers: { Cookie: cookie } });
    assert.equal(file.status, 200, "복원한 노트 파일 조회 실패");
    assert.equal(await file.text(), expected, "원문과 승인본의 구분 실패");
  }
  const note = await request(`/notes?note=${noteId}`, { headers: { Cookie: cookie } });
  assert.equal(note.status, 200);
  assert.match(await note.text(), /선택한 부분/, "복원된 초안 표시 실패");
  const practice = await request("/practice?concept=transaction", { headers: { Cookie: cookie } });
  assert.equal(practice.status, 200);
  const history = await practice.text();
  assert.match(history, /복원한 목차/, "문항 버전 미상 답안 전달 실패");
  assert.match(history, /저장할 때 본 질문/, "개정 전 문항 전달 실패");
  assert.match(history, /개정 전 답안/, "개정 전 답안 전달 실패");
}

async function cleanup() {
  let failed = false;
  if (app?.pid && app.exitCode === null && app.signalCode === null) {
    const exited = once(app, "exit", { signal: AbortSignal.timeout(5_000) });
    try {
      process.kill(-app.pid, "SIGTERM");
      await exited;
    } catch {
      try { process.kill(-app.pid, "SIGKILL"); } catch (error) {
        if (error.code !== "ESRCH") failed = true;
      }
    }
  }
  if (appDirectory) {
    await rm(appDirectory, { recursive: true, force: true }).catch(() => { failed = true; });
  }
  for (const id of containers.reverse()) {
    const result = docker(["container", "rm", "--force", "--volumes", id]);
    if (result.status !== 0 && !result.stderr?.toString().includes("No such container")) failed = true;
  }
  if (failed) throw new Error("복구 검증용 임시 자원 정리 실패");
}

async function verify() {
  const context = command("docker", ["context", "inspect", "--format", "{{.Endpoints.docker.Host}}"], { env: dockerEnv });
  dockerHost = success(context, "로컬 Docker 환경 확인 실패").toString().trim();
  if (!/^unix:\/\/\/[^\n]+$/.test(dockerHost)) throw new Error("로컬 Unix 소켓 Docker 환경이 필요합니다.");

  const source = await startDatabase("원본");
  const target = await startDatabase("복원");
  createDatabase(source, sourceDb);
  success(command(process.execPath, ["node_modules/node-pg-migrate/bin/node-pg-migrate.js", "up"], {
    env: { ...subprocessEnv, DATABASE_URL: databaseUrl(source, sourceDb) },
  }), "원본 개발 DB 마이그레이션 실패");
  seed(source);

  const original = snapshot(source, sourceDb);
  assert.equal(original.events.length, 2, "모의 복습 이력은 2건이어야 합니다.");
  assert.equal(original.states.length, 1, "모의 학습 상태는 1건이어야 합니다.");
  assert.ok(original.migrations.length > 0, "마이그레이션 이력이 필요합니다.");
  const archive = success(pgCommand(source, "pg_dump", sourceDb, ["--format=custom"]), "개발 DB 덤프 생성 실패");
  restore(target, restoredDb, archive);
  assert.deepEqual(snapshot(target, restoredDb), original, "복원 기록이 원본과 다릅니다.");
  console.log("복습 이력·학습 상태·노트·원문·저장 요청·답안·마이그레이션 복원 확인");

  // 목차는 읽히지만 복원 중 데이터 읽기에 실패하는 덤프를 사용한다.
  const damaged = archive.subarray(0, -8);
  success(docker(["exec", "--interactive", target.id, "pg_restore", "--list"], { input: damaged }), "손상본의 목차 확인 실패");
  assert.throws(() => restore(target, damagedDb, damaged), /잘린 덤프 읽기 실패/);
  assert.equal(sql(target, damagedDb, "SELECT count(*) FROM pg_tables WHERE schemaname = 'public'"), "0", "잘린 덤프 복원 중 변경이 남았습니다.");
  assert.throws(() => restore(target, restoredDb, archive), /복원 대상 DB가 이미 있습니다/);
  assert.deepEqual(snapshot(target, restoredDb), original, "복원 재시도 후 기록이 변경되었습니다.");
  console.log("잘린 덤프 롤백과 기존 대상 재복원 거부 확인");

  await verifyApp(target);
  const countSessions = "SELECT count(*) FROM auth_session";
  assert.equal(sql(target, restoredDb, countSessions), "1", "복원 DB에서 로그인 세션을 찾을 수 없습니다.");
  assert.equal(sql(source, sourceDb, countSessions), "0", "원본 DB에 로그인 세션이 생성되었습니다.");
  assert.deepEqual(snapshot(target, restoredDb), original, "앱 조회 후 복원 기록이 변경되었습니다.");
  assert.deepEqual(snapshot(source, sourceDb), original, "원본 개발 DB의 학습 기록이 변경되었습니다.");
  console.log("복원 DB 앱 로그인, 홈 예정일·학습 시작 1개 및 조회 전후 기록 보존 확인");
}

if (process.argv.length !== 2) {
  console.error("사용법은 node scripts/verify-dev-backup.mjs 입니다. 인자를 받지 않습니다.");
  process.exitCode = 1;
} else {
  for (const signal of ["SIGINT", "SIGTERM"]) {
    process.on(signal, () => interrupt.abort(new Error("백업 복구 검증을 중단했습니다.")));
  }
  try {
    await verify();
  } catch (error) {
    // 외부 명령의 오류 본문과 DB·인증 접속 정보는 로그에 남기지 않는다.
    console.error(`백업 복구 검증 실패 (${error instanceof Error ? error.message : "원인 확인 필요"})`);
    process.exitCode = 1;
  } finally {
    try { await cleanup(); } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
  }
}
