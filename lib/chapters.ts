import { domainLabel, type Concept } from "./concepts.ts";
import { type orderStudyPath, prerequisiteIds } from "./study-path.ts";
import { getTopics } from "./study-topics.ts";
import type { ReviewDate } from "./progress.ts";
import { getVerifiedExamConnections, type ExamData } from "./exams.ts";

export function chaptersFor(concepts: Concept[], { ordered, unresolved }: ReturnType<typeof orderStudyPath>, exams: ExamData) {
  const topics = getTopics(concepts);
  const byId = new Map(concepts.map((concept) => [concept.id, concept]));
  const domains = [...new Set(concepts.flatMap((concept) => concept.domains))].sort();
  return domains.map((domain) => {
    const groups = topics.get(domain) ?? [];
    const grouped = new Set<string>();
    const sections = groups.map(({ id, question, conceptIds }) => {
      const start = grouped.size;
      for (const conceptId of conceptIds) grouped.add(conceptId);
      return { id, question, start, end: grouped.size };
    });
    const rest = [...ordered, ...unresolved].filter(c => c.domains.includes(domain) && !grouped.has(c.id));
    if (rest.length) sections.push({ id: "", question: groups.length ? "그 밖의 개념" : "전체 개념", start: grouped.size, end: grouped.size + rest.length });
    const sequence = [...Array.from(grouped, id => byId.get(id)!), ...rest];
    const steps = sequence.map((concept) => ({
      id: concept.id,
      name: concept.name,
      unresolved: unresolved.includes(concept),
      prerequisites: prerequisiteIds(concept).map((id) => ({
        id, name: byId.get(id)?.name, domain: byId.get(id)?.domains[0],
      })),
    }));
    const examLinks = sequence.flatMap(({ id, name }) =>
      getVerifiedExamConnections(exams, id).areas.map(({ area, syllabus, relation }) => ({
        id, name, href: `/exam?version=${syllabus.id}#${area.id}`,
        label: `${syllabus.start.slice(0, 4)} ~ ${syllabus.end.slice(0, 4)} · ${area.name}`,
        reason: relation.reason,
      })),
    );
    const stateIds = [...new Set(steps.flatMap(step => [step.id, ...step.prerequisites.map(link => link.id)]))];
    return { domain, title: domainLabel(domain), steps, sections, examLinks, stateIds };
  });
}

export type ChapterIndex = ReturnType<typeof chaptersFor>[number];
export type Domain = { domain: string; title: string; count: number };

export function withProgress({ domain, title, steps, sections, examLinks }: ChapterIndex, rows?: ReviewDate[]) {
  const dates = new Map(rows?.map(row => [row.concept_id, row.next_review_date]));
  return {
    domain, title, sections, examLinks, unavailable: !rows,
    steps: steps.map(step => ({
      ...step, date: dates.get(step.id),
      prerequisites: step.prerequisites.map(link => ({ ...link, date: dates.get(link.id) })),
    })),
  };
}

export type Chapter = ReturnType<typeof withProgress>;
