"use client";

import { useResource } from "../use-resource";
import { Disclosure } from "../path/disclosure";
import { useState } from "react";
import { practiceChecks, practiceFields, type AttemptSummary, type PracticeAnswer, type PracticeAttempt, type PracticeTaskSnapshot } from "@/lib/practice";

const attemptDate = new Intl.DateTimeFormat("ko-KR", {
  dateStyle: "medium",
  timeStyle: "medium",
  timeZone: "Asia/Seoul",
});

function formatAttemptDate(value: string) {
  return attemptDate.format(new Date(value));
}

export function AnswerText({ answer }: { answer: PracticeAnswer }) {
  const fields = practiceFields.filter(({ key }) => answer[key].trim());
  return (
    <dl className="practice-answer">
      {fields.map(({ key, label }) => (
        <div key={key}><dt>{label}</dt><dd>{answer[key]}</dd></div>
      ))}
    </dl>
  );
}

function AttemptDetails({ title, url, showPrompt }: { title: string; url: string; showPrompt?: boolean }) {
  const { data: attempt, error, retry } = useResource<PracticeAttempt>(url);
  if (!attempt) return (
    <p role="status">{error ? <>{error} <button onClick={retry}>다시 시도</button></> : "답안을 불러오는 중입니다."}</p>
  );
  const checkedLabels = practiceChecks.filter(({ key }) => attempt.checks.includes(key)).map(({ label }) => label);
  return (
    <div>
      <h4>{title}</h4>
      {showPrompt && attempt.taskSnapshot && <StoredPrompt snapshot={attempt.taskSnapshot} />}
      <time dateTime={attempt.submittedAt}>{formatAttemptDate(attempt.submittedAt)}</time>
      <AnswerText answer={attempt} />
      {checkedLabels.length > 0 && <p>점검한 항목 · {checkedLabels.join(", ")}</p>}
      {attempt.improvement.trim() && (
        <dl className="practice-answer"><div><dt>개선점</dt><dd>{attempt.improvement}</dd></div></dl>
      )}
    </div>
  );
}

function AttemptSelection({ attempts, url, compare = true, previous }: {
  attempts: AttemptSummary[]; url: string; compare?: boolean; previous?: boolean;
}) {
  const [firstId, setFirstId] = useState("");
  const [secondId, setSecondId] = useState("");
  const first = attempts.find(({ id }) => id === firstId) ?? attempts[0];
  const second = compare
    ? attempts.find(({ id }) => id === secondId && id !== first?.id) ?? attempts.find(({ id }) => id !== first?.id)
    : undefined;
  const options = attempts.map(({ id, submittedAt }, index) => ({
    id, label: `시도 ${attempts.length - index} · ${formatAttemptDate(submittedAt)}`,
  }));

  if (!first) return <p>이 문항에 저장한 답안이 없습니다.</p>;

  return (
    <>
      {options.length > 1 && (
        <div className="practice-attempt-picker">
          <label>{second ? "첫 번째 시도" : "열어 볼 시도"}
            <select value={first.id} onChange={(event) => setFirstId(event.target.value)}>
              {options.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
            </select>
          </label>
          {second && (
            <label>두 번째 시도
              <select value={second.id} onChange={(event) => setSecondId(event.target.value)}>
                {options.filter(({ id }) => id !== first.id).map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
              </select>
            </label>
          )}
        </div>
      )}
      <div className="practice-columns">
        <AttemptDetails title={second ? "첫 번째 시도" : "저장한 시도"} url={url + "&id=" + first.id} showPrompt={previous} />
        {second && <AttemptDetails title="두 번째 시도" url={url + "&id=" + second.id} />}
      </div>
    </>
  );
}

function StoredPrompt({ snapshot }: { snapshot: PracticeTaskSnapshot }) {
  return snapshot.kind === "recall" ? <p>{snapshot.question}</p> : (
    <>
      <p>{snapshot.title} · {snapshot.location}</p>
      <p><a className="practice-link" href={snapshot.url} target="_blank" rel="noreferrer">저장 당시 공식 문제지 링크 ↗</a></p>
    </>
  );
}

function AttemptGroups({ url, currentRevision }: { url: string; currentRevision?: string }) {
  const { data, error, retry } = useResource<AttemptSummary[]>(url);
  if (!data) return (
    <p role="status">{error ? <>{error} <button onClick={retry}>다시 시도</button></> : "시도 목록을 불러오는 중입니다."}</p>
  );
  const groups = new Map<string | null, AttemptSummary[]>();
  for (const attempt of data) {
    const group = groups.get(attempt.revision);
    if (group) group.push(attempt);
    else groups.set(attempt.revision, [attempt]);
  }
  const unknown = groups.get(null);
  return (
    <>
      {currentRevision && (
        <div>
          <h4>현재 문항</h4>
          <AttemptSelection url={url} attempts={groups.get(currentRevision) ?? []} />
        </div>
      )}
      {Array.from(groups, ([revision, attempts]) => revision && revision !== currentRevision && (
        <Disclosure key={revision} title={`지난 문항 · 최근 시도 ${formatAttemptDate(attempts[0].submittedAt)}`}>
          <AttemptSelection url={url} attempts={attempts} previous />
        </Disclosure>
      ))}
      {unknown && (
        <Disclosure title="문항 버전 미상">
          <p>저장 당시 문항 정보가 없어 답안을 한 건씩 열 수 있습니다.</p>
          <AttemptSelection url={url} attempts={unknown} compare={false} />
        </Disclosure>
      )}
    </>
  );
}

export function PracticeHistory({ conceptId, taskId, currentRevision, initiallyOpen }: {
  conceptId: string;
  taskId: string;
  currentRevision?: string;
  initiallyOpen?: boolean;
}) {
  return (
    <Disclosure title="이 과제의 지난 시도" className="practice-history" active={initiallyOpen}>
      <AttemptGroups url={`/api/practice?concept=${conceptId}&task=${taskId}`} currentRevision={currentRevision} />
    </Disclosure>
  );
}
