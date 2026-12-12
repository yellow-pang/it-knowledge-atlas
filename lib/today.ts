import type { Catalog } from "./catalog";
import type { ProgressSummary } from "./progress";
import { domainLabel, type Concept } from "./concepts.ts";
import { pageSize } from "./pagination.ts";

export function listItem(concept: Concept, due?: string) {
  return { id: concept.id, name: concept.name, label: due ? `복습 예정일 ${due}` : concept.domains.map(domainLabel).join(" · ") };
}

export function todayPlan(catalog: Catalog, summary: ProgressSummary, today: string) {
  const { byId, chapters, concepts } = catalog;
  const learned = new Set(summary.learned);
  const counts = new Map<string, number>();
  for (const id of learned) {
    for (const domain of new Set(byId.get(id)!.domains)) counts.set(domain, (counts.get(domain) ?? 0) + 1);
  }
  const suggestion = catalog.suggest(summary, today);
  const next = suggestion?.concept;
  const starterIds = new Set<string>();
  for (const group of chapters) {
    if (counts.get(group.domain) === group.steps.length) continue;
    const first = group.steps.find(step => !step.unresolved && !learned.has(step.id) &&
      step.prerequisites.every(link => learned.has(link.id)));
    if (first && first.id !== next?.id) starterIds.add(first.id);
  }
  const starters = [...starterIds].sort().map(id => listItem(byId.get(id)!));
  const fresh = concepts.length - learned.size;
  const more = fresh - starters.length - (next && !learned.has(next.id) ? 1 : 0);

  function freshPage(offset: number) {
    const items = [];
    for (const concept of concepts) {
      if (learned.has(concept.id) || starterIds.has(concept.id) || concept.id === next?.id) continue;
      if (offset-- > 0) continue;
      items.push(listItem(concept));
      if (items.length === pageSize) break;
    }
    return { items, total: more };
  }

  return { suggestion, fresh, starters, more, counts, freshPage };
}
