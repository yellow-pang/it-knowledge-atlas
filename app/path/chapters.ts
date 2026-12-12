import { domainLabel, type Concept } from "@/lib/concepts";
import { orderStudyPath, prerequisiteIds } from "@/lib/study-path";
import type { State } from "@/lib/progress";

export function chaptersFor(concepts: Concept[], states?: State[]) {
  const { ordered, unresolved } = orderStudyPath(concepts);
  const dates = new Map(states?.map((state) => [state.concept_id, state.next_review_date]));
  const names = new Map(concepts.map((concept) => [concept.id, concept.name]));
  const domains = [...new Set(concepts.flatMap((concept) => concept.domains))].sort();
  return domains.map((domain) => ({
    domain,
    title: domainLabel(domain),
    steps: [...ordered, ...unresolved]
      .filter((concept) => concept.domains.includes(domain))
      .map((concept) => ({
        id: concept.id,
        name: concept.name,
        date: dates.get(concept.id),
        unresolved: unresolved.includes(concept),
        prerequisites: prerequisiteIds(concept).map((id) => ({ id, name: names.get(id), date: dates.get(id) })),
      })),
  }));
}

export type Chapter = ReturnType<typeof chaptersFor>[number];
