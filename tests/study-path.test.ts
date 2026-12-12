import assert from "node:assert/strict";
import { test } from "node:test";
import { getConcepts, type Concept } from "../lib/concepts.ts";
import type { State } from "../lib/progress.ts";
import { orderStudyPath, createStudyPlan } from "../lib/study-path.ts";

const concepts = getConcepts();
const plan = createStudyPlan(concepts);
function recommend(graph: Concept[], states: State[], today: string) {
  const index = graph === concepts ? plan : createStudyPlan(graph);
  const active = states.filter(row => index.byId.has(row.concept_id));
  const due = active.filter(row => row.next_review_date <= today)
    .sort((a, b) => a.next_review_date.localeCompare(b.next_review_date));
  return index.suggest({ learned: active.map(row => row.concept_id), due, dueCount: due.length }, today);
}
const today = "2026-12-12";
const state = (concept_id: string, next_review_date = "2026-12-13"): State => ({
  concept_id,
  first_reviewed_at: new Date("2026-12-11T04:00:00Z"),
  last_reviewed_at: new Date("2026-12-11T04:00:00Z"),
  next_review_date,
  rule_version: "fixed-1-3-7-v1",
});

function node(id: string, ...prerequisites: string[]): Concept {
  return {
    ...concepts[0],
    id,
    relations: prerequisites.map(target => ({ type: "prerequisite", id: target })),
  };
}

test("첫 학습은 후속 개념의 조건을 가장 많이 채우는 선행 개념을 추천한다", () => {
  const graph = [
    node("a"), node("b"), node("c", "a"), node("d", "b"), node("e", "b"), node("f", "a", "b"),
  ];
  const first = recommend(graph, [], today);
  assert.equal(first?.concept.id, "b");
  assert.match(first?.reason ?? "", /후속 개념 2개/);

  const next = recommend(graph, [state("a"), state("b")], today);
  assert.match(next?.reason ?? "", /선행 개념에 학습 기록이 있습니다/);
});

test("실제 개념은 모두 선행 학습을 마친 뒤 추천받을 수 있다", () => {
  const learned = new Set<string>();
  for (let i = 0; i < concepts.length; i++) {
    const next = recommend(concepts, Array.from(learned, id => state(id)), today);
    assert.ok(next, "남은 개념의 선행 관계를 확인하세요");
    const { id, relations } = next.concept;
    assert.ok(!learned.has(id), id);
    for (const relation of relations) {
      if (relation.type === "prerequisite") assert.ok(learned.has(relation.id), id);
    }
    learned.add(id);
  }
});

test("순환과 누락을 보류하고 관계가 정상인 경로를 이어서 추천한다", () => {
  const graph = [
    node("cycle-a", "cycle-b"),
    node("cycle-b", "cycle-a"),
    node("dangling", "deleted"),
    node("after-dangling", "dangling"),
    node("after-root", "root"),
    node("root"),
  ];
  const { ordered, unresolved } = orderStudyPath(graph);
  assert.deepEqual(ordered.map(concept => concept.id), ["root", "after-root"]);
  assert.deepEqual(unresolved.map(concept => concept.id), ["after-dangling", "cycle-a", "cycle-b", "dangling"]);
  assert.equal(recommend(graph, [state("deleted", "2026-12-01")], today)?.concept.id, "root");
  assert.equal(recommend(graph, [state("root")], today)?.concept.id, "after-root");
  assert.equal(recommend(graph, [state("root"), state("after-root")], today), undefined);
});

test("모든 개념을 평가한 뒤에는 예정일이 온 복습만 추천한다", () => {
  const completed = concepts.map(concept => state(concept.id));
  assert.equal(recommend(concepts, completed, today), undefined);

  const due = [
    ...completed.filter(row => !["acid", "transaction"].includes(row.concept_id)),
    state("acid", today),
    state("transaction", "2026-12-11"),
    state("deleted", "2026-12-01"),
  ];
  const next = recommend(concepts, due, today);
  assert.equal(next?.concept.id, "transaction");
  assert.match(next?.reason ?? "", /2026-12-11/);
});

test("선행을 건너뛴 평가와 공동 선행 조건이 추천의 후속 개수에 반영된다", () => {
  const partial = [
    node("a"), node("b"), node("c"), node("d", "a"), node("e", "a"), node("f", "b", "c"), node("g", "b", "c"),
  ];
  assert.equal(recommend(partial, [], today)?.concept.id, "a");
  assert.equal(recommend(partial, [state("c")], today)?.concept.id, "a");
  const next = recommend(partial, [state("c"), state("d")], today);
  assert.equal(next?.concept.id, "b");
  assert.match(next?.reason ?? "", /후속 개념 2개/);
});
