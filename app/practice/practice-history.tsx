"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { practiceChecks, practiceFields, type PracticeAnswer, type PracticeAttempt } from "@/lib/practice";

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

export function PracticeHistory({ attempts, loadFailed }: { attempts: PracticeAttempt[]; loadFailed: boolean }) {
  const router = useRouter();
  const [refreshing, startTransition] = useTransition();
  const [firstId, setFirstId] = useState("");
  const [secondId, setSecondId] = useState("");
  const first = attempts.find(({ id }) => id === firstId) ?? attempts[0];
  const second = attempts.find(({ id }) => id === secondId && id !== first?.id) ??
    attempts.find(({ id }) => id !== first?.id);
  const options = attempts.map(({ id, submittedAt }, index) => ({
    id, label: `시도 ${attempts.length - index} · ${formatAttemptDate(submittedAt)}`,
  }));

  return (
    <details className="practice-history">
      <summary>이 과제의 지난 시도 비교</summary>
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
      {first ? (
        <>
          {second ? (
            <div className="practice-attempt-picker">
              <label>첫 번째 시도
                <select value={first.id} onChange={(event) => setFirstId(event.target.value)}>
                  {options.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                </select>
              </label>
              <label>두 번째 시도
                <select value={second.id} onChange={(event) => setSecondId(event.target.value)}>
                  {options.filter(({ id }) => id !== first.id).map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                </select>
              </label>
            </div>
          ) : <p>같은 과제로 한 번 더 작성하면 두 시도를 비교할 수 있습니다.</p>}
          <div className="practice-columns">
            <AttemptDetails title={second ? "첫 번째 시도" : "저장한 시도"} attempt={first} />
            {second && <AttemptDetails title="두 번째 시도" attempt={second} />}
          </div>
        </>
      ) : !loadFailed && <p>저장한 답안이 없습니다.</p>}
    </details>
  );
}
