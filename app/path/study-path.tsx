import { readingOf, type Catalog } from "@/lib/catalog";
import { withProgress } from "@/lib/chapters";
import { getPracticeTasks } from "@/lib/practice-tasks";
import { getProgressSummary, getReviewDates } from "@/lib/progress";
import { seoulDate } from "@/lib/review";
import { PracticeWorkspace } from "../practice/practice-workspace";
import { PathWorkspace } from "./path-workspace";
import "../practice/practice.css";
import "./path.css";

export type StudyQuery = { concept?: string | string[]; task?: string | string[]; domain?: string };

export async function StudyPath({
  catalog,
  query,
  practice = false,
}: {
  catalog: Catalog;
  query: StudyQuery;
  practice?: boolean;
}) {
  const today = seoulDate(new Date());
  const { byId, byDomain, domains, exams } = catalog;
  const selected = typeof query.concept === "string" ? byId.get(query.concept) : undefined;
  const domain = selected?.domains.find(id => id === query.domain) ?? selected?.domains.slice().sort()[0];
  const summary = selected ? undefined : await getProgressSummary(catalog.ids, today).catch(() => undefined);
  const next = summary && catalog.suggest(summary, today);
  const concept = selected ?? next?.concept ?? byId.get(catalog.chapters[0]?.steps[0]?.id);
  const chapter = concept && byDomain.get(domain ?? concept.domains.slice().sort()[0]);
  if (!concept || !chapter)
    return (
      <main className="shell">
        <h1>학습 경로</h1>
        <p>표시할 개념이 없습니다.</p>
      </main>
    );

  const startWithPractice = practice || typeof query.task === "string";
  const learned = summary && new Set(summary.learned);
  const ids = learned ? chapter.stateIds.filter(id => learned.has(id)) : chapter.stateIds;
  const rows = selected || summary ? await getReviewDates(ids).catch(() => undefined) : undefined;
  const current = withProgress(chapter, rows);
  const date = current.steps.find(step => step.id === concept.id)?.date;
  const showReading = selected && !startWithPractice && (!date || date > today);
  return (
    <PathWorkspace
      key={selected ? `lesson:${selected.id}` : "overview"}
      currentId={concept.id}
      current={current}
      domains={domains}
      today={today}
      open={Boolean(selected)}
      recommendedId={next?.concept.id}
      reason={next?.reason}
      invalid={query.concept !== undefined && !selected}
      initialReading={showReading ? readingOf(selected) : undefined}
    >
      {selected && (
        <PracticeWorkspace
          conceptId={concept.id}
          tasks={getPracticeTasks(concept, exams)}
          requestedTaskId={typeof query.task === "string" ? query.task : undefined}
          reference={{
            recall: concept.recall,
            verification: concept.verification,
            aiAssistance: concept.aiAssistance,
            sources: concept.sources,
          }}
        />
      )}
    </PathWorkspace>
  );
}
