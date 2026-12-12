import "server-only";
import type { Concept } from "@/lib/concepts";
import { getVerifiedExamConnections, type ExamData } from "@/lib/exams";
import { recallTaskId, type PracticeTask } from "@/lib/practice";

export function getPracticeTasks(concept: Concept, exams: ExamData): PracticeTask[] {
  const { questions } = getVerifiedExamConnections(exams, concept.id);
  const tasks: PracticeTask[] = [
    { id: recallTaskId, kind: "recall", title: "일반 회상 과제", question: concept.recall.question },
  ];
  for (const { paper, relation } of questions) {
    const track = exams.tracks.find(({ id }) => id === paper.trackId);
    if (!track || !paper.period || !paper.question || !paper.location) continue;
    tasks.push({
      id: `exam-${paper.id}`,
      kind: "exam",
      title: `${track.name} ${paper.year}년 제${paper.session}회 ${paper.period}교시 ${paper.question}번`,
      url: paper.source.url,
      location: paper.location,
      checked: paper.source.checked,
      review: [paper.review, relation.review].filter(Boolean).join(" · "),
    });
  }
  return tasks;
}
