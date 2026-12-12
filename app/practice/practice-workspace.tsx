"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ReviewForm } from "@/app/concepts/[id]/review-form";
import { recallTaskId, type PracticeAttempt, type PracticeTask } from "@/lib/practice";
import { PracticeEditor, type PracticeReference } from "./practice-editor";
import { PracticeHistory } from "./practice-history";

export function PracticeWorkspace({
  conceptId, conceptName, tasks, initialAttempts, requestedTaskId, reference,
}: {
  conceptId: string;
  conceptName: string;
  tasks: PracticeTask[];
  initialAttempts: PracticeAttempt[] | null;
  requestedTaskId?: string;
  reference: PracticeReference;
}) {
  const router = useRouter();
  const [selectedTaskId, setSelectedTaskId] = useState(requestedTaskId ?? recallTaskId);
  const [revealedTasks, setRevealedTasks] = useState<ReadonlySet<string>>(new Set());
  const activeIds = new Set(tasks.map(({ id }) => id));
  const archivedTaskIds = [...new Set((initialAttempts ?? []).map(({ taskId }) => taskId))]
    .filter(id => !activeIds.has(id));
  const archived = archivedTaskIds.includes(selectedTaskId);
  const activeTaskId = selectedTaskId;
  const choices = [
    ...tasks.map(({ id, snapshot }) => ({ id, title: snapshot.title })),
    ...archivedTaskIds.map((id) => {
      const snapshot = initialAttempts?.find((attempt) => attempt.taskId === id && attempt.taskSnapshot)?.taskSnapshot;
      return { id, title: `지난 과제 · ${snapshot?.title ?? id}` };
    }),
  ];

  function selectTask(id: string) {
    const url = new URL(window.location.href);
    if (id === recallTaskId) url.searchParams.delete("task");
    else url.searchParams.set("task", id);
    window.history.replaceState(null, "", url);
    setSelectedTaskId(id);
  }

  function setRevealed(id: string, show: boolean) {
    setRevealedTasks((current) => {
      const next = new Set(current);
      if (show) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  if (!activeIds.has(selectedTaskId) && !archived) {
    return (
      <section>
        <p role="alert">{initialAttempts === null
          ? "지난 과제를 불러오지 못했습니다. 연결을 확인한 뒤 다시 시도하세요."
          : "이 개념에서 요청한 과제나 저장된 시도를 찾을 수 없습니다."}</p>
        {initialAttempts === null && (
          <button className="practice-button" onClick={() => router.refresh()}>다시 불러오기</button>
        )}
        <button className="practice-button practice-button-secondary" onClick={() => selectTask(recallTaskId)}>
          일반 회상 과제 열기
        </button>
      </section>
    );
  }

  return (
    <>
      <div className="practice-concept-heading">
        <h2>{conceptName}</h2>
        <Link href={`/concepts/${conceptId}`} target="_blank" rel="noreferrer">개념 상세 보기 (새 탭)</Link>
      </div>
      {choices.length > 1 && (
        <div className="practice-task-picker" role="group" aria-label="연습 과제">
          {choices.map(({ id, title }) => (
            <button
              key={id}
              type="button"
              className="practice-button practice-button-secondary"
              aria-pressed={activeTaskId === id}
              aria-controls={`practice-task-${id}`}
              onClick={() => selectTask(id)}
            >{title}</button>
          ))}
        </div>
      )}
      {tasks.map((task) => (
        <div key={task.id} id={`practice-task-${task.id}`} hidden={activeTaskId !== task.id}>
          <PracticeEditor
            conceptId={conceptId}
            task={task}
            initialAttempts={initialAttempts?.filter(({ taskId }) => taskId === task.id) ?? null}
            reference={reference}
            revealed={revealedTasks.has(task.id)}
            onReveal={(show) => setRevealed(task.id, show)}
          />
        </div>
      ))}
      {archived && (
        <section id={`practice-task-${activeTaskId}`} key={activeTaskId} aria-label="지난 과제 답안">
          <h3>{choices.find(({ id }) => id === activeTaskId)?.title}</h3>
          <p>현재 출제 근거를 확인할 수 없어 저장된 시도만 볼 수 있습니다.</p>
          <PracticeHistory
            attempts={initialAttempts?.filter(({ taskId }) => taskId === activeTaskId) ?? []}
            loadFailed={false}
            initiallyOpen
          />
        </section>
      )}
      <div hidden={archived || !revealedTasks.has(activeTaskId)}>
        <p>답안 저장과 복습 평가는 별도입니다. 아래에서 기억 상태를 선택하면 이 개념의 다음 복습일이 바뀝니다.</p>
        <ReviewForm conceptId={conceptId} />
      </div>
    </>
  );
}
