"use client";

import { useResource } from "../use-resource";
import { useState } from "react";
import { ReviewForm } from "@/app/concepts/[id]/review-form";
import { recallTaskId, type AttemptedTask, type PracticeTask } from "@/lib/practice";
import { PracticeEditor, type PracticeReference } from "./practice-editor";
import { PracticeHistory } from "./practice-history";

export function PracticeWorkspace({
  conceptId, tasks, requestedTaskId, reference,
}: {
  conceptId: string;
  tasks: PracticeTask[];
  requestedTaskId?: string;
  reference: PracticeReference;
}) {
  const history = useResource<AttemptedTask[]>(`/api/practice?concept=${conceptId}`);
  const [selectedTaskId, setSelectedTaskId] = useState(requestedTaskId ?? recallTaskId);
  const [revealedTasks, setRevealedTasks] = useState<ReadonlySet<string>>(new Set());
  const activeIds = new Set(tasks.map(({ id }) => id));
  const past = (history.data ?? []).filter(task => !activeIds.has(task.id));
  const archived = past.some(task => task.id === selectedTaskId);
  const activeTaskId = selectedTaskId;
  const choices = [
    ...tasks.map(({ id, snapshot }) => ({ id, title: snapshot.title })),
    ...past.map(({ id, title }) => ({ id, title: `지난 과제 · ${title ?? id}` })),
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

  const problem = history.error && (
    <p role="alert">지난 과제를 확인하지 못했습니다. {history.error} <button onClick={history.retry}>다시 시도</button></p>
  );
  if (!activeIds.has(selectedTaskId) && !archived) {
    return (
      <section>
        {problem || <p role="status">{history.data
          ? "이 개념에서 요청한 과제나 저장된 시도를 찾을 수 없습니다."
          : "지난 과제를 확인하고 있습니다."}</p>}
        <button className="practice-button practice-button-secondary" onClick={() => selectTask(recallTaskId)}>
          일반 회상 과제 열기
        </button>
      </section>
    );
  }

  return (
    <>
      {problem}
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
            hasHistory={history.data?.some(item => item.id === task.id) ?? false}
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
            conceptId={conceptId}
            taskId={activeTaskId}
            initiallyOpen
          />
        </section>
      )}
      <div hidden={archived || !revealedTasks.has(activeTaskId)}>
        <ReviewForm conceptId={conceptId} />
      </div>
    </>
  );
}
