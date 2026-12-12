import { domainLabel, type Concept } from "@/lib/concepts";
import { orderStudyPath, prerequisiteIds } from "@/lib/study-path";
import { getTopics } from "@/lib/study-topics";
import type { State } from "@/lib/progress";

export function chaptersFor(concepts: Concept[], states?: State[]) {
  const { ordered, unresolved } = orderStudyPath(concepts);
  const topics = getTopics(concepts);
  const dates = new Map(states?.map((state) => [state.concept_id, state.next_review_date]));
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
      date: dates.get(concept.id),
      unresolved: unresolved.includes(concept),
      prerequisites: prerequisiteIds(concept).map((id) => ({
        id, name: byId.get(id)?.name, date: dates.get(id), domain: byId.get(id)?.domains[0],
      })),
    }));
    return { domain, title: domainLabel(domain), steps, sections };
  });
}

export type Chapter = ReturnType<typeof chaptersFor>[number];
