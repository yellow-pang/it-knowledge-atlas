"use client";

import Link from "next/link";
import { useState } from "react";
import { ReviewForm } from "@/app/concepts/[id]/review-form";
import { recallTaskId, type PracticeAttempt, type PracticeTask } from "@/lib/practice";
import { PracticeEditor, type PracticeReference } from "./practice-editor";

export function PracticeWorkspace({
  conceptId, conceptName, tasks, initialAttempts, reference,
}: {
  conceptId: string;
  conceptName: string;
  tasks: PracticeTask[];
  initialAttempts: PracticeAttempt[] | null;
  reference: PracticeReference;
}) {
  const [selectedTaskId, setSelectedTaskId] = useState(recallTaskId);
  const [revealedTasks, setRevealedTasks] = useState<ReadonlySet<string>>(new Set());
  const activeTaskId = tasks.some(({ id }) => id === selectedTaskId) ? selectedTaskId : recallTaskId;

  function setRevealed(id: string, show: boolean) {
    setRevealedTasks((current) => {
      const next = new Set(current);
      if (show) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  return (
    <>
      <div className="practice-concept-heading">
        <h2>{conceptName}</h2>
        <Link href={`/concepts/${conceptId}`} target="_blank" rel="noreferrer">개념 상세 보기 (새 탭)</Link>
      </div>
      {tasks.length > 1 && (
        <div className="practice-task-picker" role="group" aria-label="연습 과제">
          {tasks.map(({ id, title }) => (
            <button
              key={id}
              type="button"
              className="practice-button practice-button-secondary"
              aria-pressed={activeTaskId === id}
              aria-controls={`practice-task-${id}`}
              onClick={() => setSelectedTaskId(id)}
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
      <div hidden={!revealedTasks.has(activeTaskId)}>
        <p>답안 저장과 복습 평가는 별도입니다. 아래에서 기억 상태를 선택하면 이 개념의 다음 복습일이 바뀝니다.</p>
        <ReviewForm conceptId={conceptId} />
      </div>
    </>
  );
}
