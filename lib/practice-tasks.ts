import "server-only";
import { createHash } from "node:crypto";
import type { Concept } from "@/lib/concepts";
import { getVerifiedExamConnections, type ExamData } from "@/lib/exams";
import { recallTaskId, type PracticePrompt, type PracticeTask, type PracticeTaskSnapshot } from "@/lib/practice";

function taskSnapshot(prompt: PracticePrompt): PracticeTaskSnapshot {
  // Use the actual prompt or the official question reference. Review notes can change independently.
  const revision = createHash("sha256").update(JSON.stringify(prompt)).digest("hex");
  return { ...prompt, revision };
}

export function getRecallPracticeTask(concept: Concept): PracticeTask {
  return {
    id: recallTaskId,
    snapshot: taskSnapshot({ kind: "recall", title: "일반 회상 과제", question: concept.recall.question }),
  };
}

export function getPracticeTasks(concept: Concept, exams: ExamData): PracticeTask[] {
  const { questions } = getVerifiedExamConnections(exams, concept.id);
  const tasks = [getRecallPracticeTask(concept)];
  for (const { paper, relation } of questions) {
    const track = exams.tracks.find(({ id }) => id === paper.trackId);
    if (!track || !paper.period || !paper.question || !paper.location) continue;
    tasks.push({
      id: `exam-${paper.id}`,
      snapshot: taskSnapshot({
        kind: "exam",
        title: `${track.name} ${paper.year}년 제${paper.session}회 ${paper.period}교시 ${paper.question}번`,
        url: paper.source.url,
        location: paper.location,
      }),
      evidence: {
        checked: paper.source.checked,
        reason: relation.reason,
        review: [paper.review, relation.review].filter(Boolean).join(" · "),
      },
    });
  }
  return tasks;
}
