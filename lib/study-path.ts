import type { Concept } from "./concepts";
import type { ProgressSummary } from "./progress";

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

export function createStudyPlan(concepts: Concept[]) {
  const order = orderStudyPath(concepts);
  const byId = new Map(concepts.map(c => [c.id, c]));
  const nodes = order.ordered.map((concept, rank) => ({
    concept, rank, before: prerequisiteIds(concept), after: [] as string[],
  }));
  const graph = new Map(nodes.map(node => [node.concept.id, node]));
  for (const node of nodes) {
    for (const id of node.before) graph.get(id)!.after.push(node.concept.id);
  }
  const roots = nodes.filter(node => !node.before.length);
  const initial = roots.map(node => ({
    node, count: node.after.filter(id => graph.get(id)!.before.length === 1).length,
  })).sort((a, b) => b.count - a.count);

  function suggest(summary: ProgressSummary, today: string) {
    const due = summary.due[0];
    if (due) return {
      concept: byId.get(due.concept_id)!,
      reason: due.next_review_date === today ? "오늘 복습할 개념입니다." : `복습 예정일 ${due.next_review_date}이 지났습니다.`,
    };

    // 평가한 글 주변에서만 새로 읽을 수 있는 글과 후속 조건이 달라진 글을 찾는다.
    const learned = new Set(summary.learned);
    const changed = new Set<string>();
    for (const id of learned) {
      const node = graph.get(id);
      if (!node) continue;
      for (const before of node.before) changed.add(before);
      for (const after of node.after) {
        changed.add(after);
        for (const sibling of graph.get(after)!.before) changed.add(sibling);
      }
    }
    let best = initial.find(({ node }) => !learned.has(node.concept.id) && !changed.has(node.concept.id));
    for (const id of changed) {
      const node = graph.get(id)!;
      if (learned.has(id) || !node.before.every(key => learned.has(key))) continue;
      const count = node.after.filter(key => !learned.has(key) &&
        graph.get(key)!.before.every(before => before === id || learned.has(before))).length;
      if (!best || count > best.count || (count === best.count && node.rank < best.node.rank)) best = { node, count };
    }
    if (!best) return;
    const { node, count } = best;
    const readiness = node.before.length ? "선행 개념에 학습 기록이 있습니다." : "등록된 선행 개념이 없어 바로 시작할 수 있습니다.";
    return {
      concept: node.concept,
      reason: count ? `${readiness} 이 개념을 평가하면 후속 개념 ${count}개의 선행 조건을 채웁니다.` : `아직 평가하지 않은 개념입니다. ${readiness}`,
    };
  }
  return { order, byId, suggest };
}
