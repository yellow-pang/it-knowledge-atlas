import type { Concept } from "@/lib/concepts";
import { getExamData, getVerifiedExamConnections } from "@/lib/exams";
import { listPracticeAttempts } from "@/lib/practice-storage";
import { getPracticeTasks } from "@/lib/practice-tasks";
import { getStates } from "@/lib/progress";
import { seoulDate } from "@/lib/review";
import { recommend } from "@/lib/study-path";
import { PracticeWorkspace } from "../practice/practice-workspace";
import { chaptersFor } from "./chapters";
import { PathWorkspace } from "./path-workspace";
import "../practice/practice.css";
import "./path.css";

export type StudyQuery = { concept?: string | string[]; task?: string | string[]; domain?: string };

export async function StudyPath({
  concepts,
  query,
  practice = false,
}: {
  concepts: Concept[];
  query: StudyQuery;
  practice?: boolean;
}) {
  const today = seoulDate(new Date());
  const states = await getStates().catch(() => undefined);
  const next = states && recommend(concepts, states, today);
  const chapters = chaptersFor(concepts, states);
  const selected = concepts.find((item) => item.id === query.concept);
  const concept = selected ?? next?.concept ?? concepts.find((item) => item.id === chapters[0]?.steps[0]?.id);
  if (!concept)
    return (
      <main className="shell">
        <h1>학습 경로</h1>
        <p>표시할 개념이 없습니다.</p>
      </main>
    );

  const exams = getExamData(concepts);
  const attempts = selected ? await listPracticeAttempts(selected.id).catch(() => null) : null;
  const examLinks = concepts.flatMap((item) =>
    getVerifiedExamConnections(exams, item.id).areas.map(({ area, syllabus, relation }) => ({
      id: item.id,
      name: item.name,
      href: `/exam?version=${syllabus.id}#${area.id}`,
      label: `${syllabus.start.slice(0, 4)} ~ ${syllabus.end.slice(0, 4)} · ${area.name}`,
      reason: relation.reason,
    })),
  );
  return (
    <PathWorkspace
      key={selected ? `lesson:${selected.id}` : "overview"}
      currentId={concept.id}
      chapters={chapters}
      initialDomain={query.domain}
      today={today}
      unavailable={!states}
      practice={practice || typeof query.task === "string"}
      open={Boolean(selected)}
      recommendedId={next?.concept.id}
      reason={next?.reason}
      invalid={query.concept !== undefined && !selected}
      examLinks={examLinks}
      readings={
        selected
          ? concepts.map(({ id, name, definition, summary, body, comparisonTable }) => ({
              id,
              name,
              definition,
              summary,
              body,
              comparisonTable,
            }))
          : []
      }
    >
      {selected && (
        <PracticeWorkspace
          conceptId={concept.id}
          tasks={getPracticeTasks(concept, exams)}
          initialAttempts={attempts}
          requestedTaskId={typeof query.task === "string" ? query.task : undefined}
          reference={{
            answer: concept.recall.answer,
            verification: concept.verification,
            aiAssistance: concept.aiAssistance,
            sources: concept.sources,
          }}
        />
      )}
    </PathWorkspace>
  );
}
