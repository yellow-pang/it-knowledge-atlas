"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Concept } from "@/lib/concepts";
import {
  emptyPracticeAnswer, hasPracticeAnswer, improvementLimit, practiceChecks, practiceFields,
  type PracticeAnswer, type PracticeAttempt, type PracticeCheck, type PracticeRequest, type PracticeTask,
} from "@/lib/practice";
import { AnswerText, PracticeHistory } from "./practice-history";

export type PracticeReference = {
  recall: Concept["recall"];
  verification: Concept["verification"];
  aiAssistance: string;
  sources: Concept["sources"];
};

const verificationLabels = { draft: "초안", needs_review: "검토 필요", verified: "검증 완료" };

function TaskPrompt({ task }: { task: PracticeTask }) {
  const { snapshot, evidence } = task;
  return (
    <div className="practice-prompt" data-kind={snapshot.kind}>
      <h3>{snapshot.title}</h3>
      {snapshot.kind === "recall" ? <p>{snapshot.question}</p> : (
        <>
          <p>공식 기출문제 · {snapshot.location}</p>
          <p>핵심 내용은 연결된 개념의 참고 설명입니다. 공식 해설은 제공하지 않습니다.</p>
          <a className="practice-link" href={snapshot.url} target="_blank" rel="noreferrer">공식 문제지 열기 ↗</a>
          {evidence && (
            <details>
              <summary>출처 확인 기록</summary>
              <p>확인일 {evidence.checked} · {evidence.review}</p>
            </details>
          )}
        </>
      )}
    </div>
  );
}

function CompareReference({ answer, reference, conceptId, evidence }: {
  evidence?: PracticeTask["evidence"];
  answer: PracticeAnswer;
  reference: PracticeReference;
  conceptId: string;
}) {
  return (
    <div className="practice-columns">
      <div>
        <h4>내 답안</h4>
        {hasPracticeAnswer(answer) ? <AnswerText answer={answer} /> : <p>떠올린 내용과 개념 원본을 비교해 보세요.</p>}
      </div>
      <div>
        {evidence ? (
          <>
            <h4>기출과 연결되는 부분</h4>
            <p>{evidence.reason}</p>
            <h4>관련 개념 연습 예시</h4>
            <p>{reference.recall.question}</p>
          </>
        ) : <h4>개념 원본의 핵심 내용</h4>}
        <p>{reference.recall.answer}</p>
        <Link className="practice-link" href={`/concepts/${conceptId}#principles`} target="_blank" rel="noreferrer">
          개념의 원리와 사례 보기 (새 탭)
        </Link>
        <details>
          <summary>출처와 검토 상태</summary>
          <p>{verificationLabels[reference.verification]} · AI 작성 보조 {reference.aiAssistance}</p>
          <ul>
            {reference.sources.map(({ url, title, scope, checked }) => (
              <li key={url}>
                <a className="practice-link" href={url} target="_blank" rel="noreferrer">{title} ↗</a>
                <p>{scope} · 확인 {checked}</p>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </div>
  );
}

export function PracticeEditor({
  conceptId, task: currentTask, reference: currentReference, revealed, onReveal, initialAttempts,
}: {
  conceptId: string;
  task: PracticeTask;
  reference: PracticeReference;
  revealed: boolean;
  onReveal: (show: boolean) => void;
  initialAttempts: PracticeAttempt[] | null;
}) {
  // A history refresh can bring new props while the draft still belongs to the opened prompt.
  const [{ task, reference }] = useState({ task: currentTask, reference: currentReference });
  const [attemptNumber, setAttemptNumber] = useState(1);
  const [answer, setAnswer] = useState(emptyPracticeAnswer);
  const [savedAttempts, setSavedAttempts] = useState<PracticeAttempt[]>([]);
  const [saved, setSaved] = useState(false);
  const [retry, setRetry] = useState<PracticeRequest | null>(null);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const busy = useRef(false);
  const writing = useRef<HTMLDetailsElement>(null);
  const firstInput = useRef<HTMLTextAreaElement>(null);
  const comparisonId = `practice-comparison-${task.id}`;
  const attempts = [
    ...savedAttempts,
    ...(initialAttempts ?? []).filter(({ id }) => !savedAttempts.some((attempt) => attempt.id === id)),
  ].sort((left, right) => right.submittedAt.localeCompare(left.submittedAt) || right.id.localeCompare(left.id));

  const hasAnswer = hasPracticeAnswer(answer);
  const hasSelfReview = Boolean(answer.improvement) || answer.checks.length > 0;
  const hasUnsavedInput = !saved && (hasAnswer || hasSelfReview);
  useEffect(() => {
    if (!hasUnsavedInput) return;
    function warn(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [hasUnsavedInput]);

  function toggleCheck(check: PracticeCheck) {
    setAnswer((previous) => ({
      ...previous,
      checks: previous.checks.includes(check)
        ? previous.checks.filter((item) => item !== check)
        : [...previous.checks, check],
    }));
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || saved || !revealed || !hasAnswer) return;
    busy.current = true;
    setPending(true);
    setMessage("");

    try {
      const attempt = retry ?? {
        ...answer, id: crypto.randomUUID(), conceptId, taskId: task.id, taskRevision: task.snapshot.revision,
      };
      setRetry(attempt);
      const response = await fetch("/api/practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(attempt),
      });

      if (response.status === 401) {
        setMessage("세션이 만료되었습니다. 새 탭에서 로그인한 뒤 같은 답안을 다시 저장해 주세요.");
        return;
      }

      const result: unknown = await response.json();
      if ([400, 403, 404, 409].includes(response.status)) {
        setRetry(null);
        setMessage(
          result && typeof result === "object" && "error" in result && typeof result.error === "string"
            ? result.error : "요청을 확인해 주세요.",
        );
        return;
      }
      if (!response.ok || !result || typeof result !== "object" ||
          !("submittedAt" in result) || typeof result.submittedAt !== "string") {
        throw new Error("저장 결과 확인 실패");
      }

      const savedAttempt = { ...attempt, submittedAt: result.submittedAt, taskSnapshot: task.snapshot };
      setSavedAttempts((previous) => [savedAttempt, ...previous]);
      setSaved(true);
      setRetry(null);
      setMessage("답안 시도를 저장했습니다.");
    } catch {
      setMessage("저장 여부를 확인하지 못했습니다. 연결을 확인하고 같은 답안을 다시 저장해 주세요.");
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  function startAgain() {
    setAttemptNumber(number => number + 1);
    setAnswer(emptyPracticeAnswer);
    setSaved(false);
    setMessage("");
    onReveal(false);
    if (writing.current) writing.current.open = true;
    requestAnimationFrame(() => firstInput.current?.focus());
  }

  return (
    <section className="practice-editor" data-revealed={revealed} aria-label={task.snapshot.title}>
      <TaskPrompt task={task} />
      {currentTask.snapshot.revision !== task.snapshot.revision && (
        <p role="status">문항이 바뀌었습니다. 작성한 답안을 복사한 뒤 새로고침해 새 문항을 확인해 주세요.</p>
      )}
      <form onSubmit={save}>
        <p className="practice-instruction">핵심 키워드나 목차를 떠올려 말로 설명해 보세요. 입력은 선택입니다.</p>
        <details ref={writing}>
          <summary>{revealed ? "작성한 내용 확인·수정" : "내 답안 작성 (선택)"}</summary>
          <fieldset className="practice-fields" disabled={saved || pending || Boolean(retry)}>
            <legend>내 답안 작성</legend>
            <p>답안은 비교 단계에서 직접 저장합니다. 저장 전에 페이지를 떠나면 작성한 내용이 사라집니다.</p>
            {practiceFields.map(({ key, label, maxLength, rows }, index) => (
              <label key={key}>{label}
                <textarea
                  ref={index === 0 ? firstInput : undefined}
                  name={key}
                  rows={rows}
                  maxLength={maxLength}
                  value={answer[key]}
                  onChange={(event) => setAnswer({ ...answer, [key]: event.target.value })}
                />
              </label>
            ))}
          </fieldset>
        </details>
        <button
          type="button"
          className="practice-button"
          aria-expanded={revealed}
          aria-controls={comparisonId}
          onClick={event => {
            if (writing.current) writing.current.open = false;
            const editor = event.currentTarget.closest("section");
            onReveal(!revealed);
            requestAnimationFrame(() => editor?.scrollIntoView({ block: "nearest" }));
          }}
        >{revealed ? "비교 닫기" : "핵심 내용 비교하기 →"}</button>
        <div id={comparisonId} hidden={!revealed}>
          {revealed && (
            <section className="practice-comparison">
              <h3>내 답안과 원본 비교</h3>
              <CompareReference evidence={task.evidence} answer={answer} reference={reference} conceptId={conceptId} />
              {(hasAnswer || hasSelfReview) && (
                <details>
                  <summary>답안 직접 점검 (선택)</summary>
                  <fieldset className="practice-fields practice-checks" disabled={saved || pending || Boolean(retry)}>
                    <legend>직접 점검</legend>
                    {practiceChecks.map(({ key, label, prompt }) => (
                      <label key={key} className="practice-check">
                        <input type="checkbox" checked={answer.checks.includes(key)} onChange={() => toggleCheck(key)} />
                        <span><strong>{label}</strong> {prompt}</span>
                      </label>
                    ))}
                    <label>다음 시도의 개선점
                      <textarea
                        rows={3}
                        maxLength={improvementLimit}
                        value={answer.improvement}
                        onChange={(event) => setAnswer({ ...answer, improvement: event.target.value })}
                      />
                    </label>
                  </fieldset>
                </details>
              )}
              {(hasAnswer || saved) && <div className="practice-save">
                {saved ? (
                  <button type="button" className="practice-button" onClick={startAgain}>새 시도 시작</button>
                ) : (
                  <button type="submit" className="practice-button" disabled={pending}>
                    {retry ? "같은 답안 다시 저장" : "답안 저장"}
                  </button>
                )}
                <p role="status">{pending ? "답안을 저장하는 중입니다…" : message}</p>
              </div>}
            </section>
          )}
        </div>
      </form>
      {(revealed || attempts.length > 0 || initialAttempts === null) && (
        <PracticeHistory key={attemptNumber}
          attempts={attempts}
          currentRevision={currentTask.snapshot.revision}
          loadFailed={initialAttempts === null}
        />
      )}
    </section>
  );
}
