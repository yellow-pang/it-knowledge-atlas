import type { Concept } from "./concepts";
import type { State } from "./progress";

export function prerequisiteIds(concept: Concept) {
  return [...new Set(concept.relations.filter(relation => relation.type === "prerequisite").map(relation => relation.id))];
}

export function orderStudyPath(concepts: Concept[]) {
  let pending = [...concepts].sort((a, b) => a.id.localeCompare(b.id));
  const ordered: Concept[] = [];
  const placed = new Set<string>();

  while (pending.length) {
    const ready = pending.filter(concept => prerequisiteIds(concept).every(id => placed.has(id)));
    if (!ready.length) break;
    for (const concept of ready) {
      ordered.push(concept);
      placed.add(concept.id);
    }
    pending = pending.filter(concept => !placed.has(concept.id));
  }

  return { ordered, unresolved: pending };
}

// 등록 단계에서만 차단한다. 읽을 때는 순환과 무관한 개념을 계속 추천한다.
export function checkPrerequisites(concepts: Concept[]) {
  const { unresolved } = orderStudyPath(concepts);
  if (unresolved.length) {
    throw new Error(`선행 관계 순환 또는 누락으로 순서를 정할 수 없는 개념: ${unresolved.map(c => c.id).join(", ")}`);
  }
}

export function recommend(concepts: Concept[], states: State[], today: string): { concept: Concept; reason: string } | undefined {
  const byId = new Map(concepts.map(concept => [concept.id, concept]));
  const stateById = new Map(states.map(state => [state.concept_id, state]));
  const due = states
    .filter(state => byId.has(state.concept_id) && state.next_review_date <= today)
    .sort((a, b) => a.next_review_date.localeCompare(b.next_review_date) || a.concept_id.localeCompare(b.concept_id))[0];

  if (due) {
    return {
      concept: byId.get(due.concept_id)!,
      reason: due.next_review_date === today ? "오늘 복습할 개념입니다." : `복습 예정일 ${due.next_review_date}이 지났습니다.`,
    };
  }

  const { ordered } = orderStudyPath(concepts);
  const pending = ordered.filter(concept => !stateById.has(concept.id)).map(concept => ({
    concept,
    needed: prerequisiteIds(concept).filter(id => !stateById.has(id)),
  }));
  const unlocks = new Map<string, number>();
  for (const { needed } of pending) {
    if (needed.length === 1) unlocks.set(needed[0], (unlocks.get(needed[0]) ?? 0) + 1);
  }
  const ready = pending.filter(({ needed }) => !needed.length).sort((a, b) =>
    (unlocks.get(b.concept.id) ?? 0) - (unlocks.get(a.concept.id) ?? 0),
  )[0]?.concept;

  if (ready) {
    const count = unlocks.get(ready.id);
    const readiness = prerequisiteIds(ready).length ? "선행 개념에 학습 기록이 있습니다." : "등록된 선행 개념이 없어 바로 시작할 수 있습니다.";
    return {
      concept: ready,
      reason: count ? `${readiness} 이 개념을 평가하면 후속 개념 ${count}개의 선행 조건을 채웁니다.` : `아직 평가하지 않은 개념입니다. ${readiness}`,
    };
  }
}
