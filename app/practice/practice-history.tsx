"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { practiceChecks, practiceFields, type PracticeAnswer, type PracticeAttempt, type PracticeTaskSnapshot } from "@/lib/practice";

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

function AttemptDetails({ title, attempt }: { title: string; attempt: PracticeAttempt }) {
  const checkedLabels = practiceChecks.filter(({ key }) => attempt.checks.includes(key)).map(({ label }) => label);
  return (
    <div>
      <h4>{title}</h4>
      <time dateTime={attempt.submittedAt}>{formatAttemptDate(attempt.submittedAt)}</time>
      <AnswerText answer={attempt} />
      {checkedLabels.length > 0 && <p>점검한 항목 · {checkedLabels.join(", ")}</p>}
      {attempt.improvement.trim() && (
        <dl className="practice-answer"><div><dt>개선점</dt><dd>{attempt.improvement}</dd></div></dl>
      )}
    </div>
  );
}

function AttemptSelection({ attempts, compare = true }: { attempts: PracticeAttempt[]; compare?: boolean }) {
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
        <AttemptDetails title={second ? "첫 번째 시도" : "저장한 시도"} attempt={first} />
        {second && <AttemptDetails title="두 번째 시도" attempt={second} />}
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

function groupAttempts(attempts: PracticeAttempt[]) {
  const groups = new Map<string | undefined, PracticeAttempt[]>();
  for (const attempt of attempts) {
    const revision = attempt.taskSnapshot?.revision;
    const group = groups.get(revision);
    if (group) group.push(attempt);
    else groups.set(revision, [attempt]);
  }
  return groups;
}

export function PracticeHistory({ attempts, currentRevision, loadFailed, initiallyOpen = false }: {
  attempts: PracticeAttempt[];
  currentRevision?: string;
  loadFailed: boolean;
  initiallyOpen?: boolean;
}) {
  const router = useRouter();
  const [refreshing, startTransition] = useTransition();
  const groups = groupAttempts(attempts);
  const current = currentRevision ? groups.get(currentRevision) ?? [] : [];
  const unknown = groups.get(undefined) ?? [];
  const previous = Array.from(groups.values()).filter(([{ taskSnapshot }]) => taskSnapshot && taskSnapshot.revision !== currentRevision);

  return (
    <details className="practice-history" open={initiallyOpen || undefined}>
      <summary>이 과제의 지난 시도</summary>
      {loadFailed && (
        <div>
          <p role="status">저장된 시도를 불러오지 못했습니다.</p>
          <button
            type="button"
            className="practice-button practice-button-secondary"
            disabled={refreshing}
            onClick={() => startTransition(() => router.refresh())}
          >{refreshing ? "불러오는 중…" : "다시 불러오기"}</button>
        </div>
      )}
      {currentRevision && (!loadFailed || current.length > 0) && (
        <div>
          <h4>현재 문항</h4>
          <AttemptSelection key={currentRevision} attempts={current} />
        </div>
      )}
      {previous.map((group) => {
        const [{ taskSnapshot, submittedAt }] = group;
        if (!taskSnapshot) return null;
        return (
          <details key={taskSnapshot.revision}>
            <summary>지난 문항 · 최근 시도 {formatAttemptDate(submittedAt)}</summary>
            <StoredPrompt snapshot={taskSnapshot} />
            <AttemptSelection attempts={group} />
          </details>
        );
      })}
      {unknown.length > 0 && (
        <details>
          <summary>문항 버전 미상</summary>
          <p>저장 당시 문항 정보가 없어 답안을 한 건씩 열 수 있습니다.</p>
          <AttemptSelection attempts={unknown} compare={false} />
        </details>
      )}
    </details>
  );
}
