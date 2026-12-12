import assert from "node:assert/strict";
import { test } from "node:test";
import { getConcepts, type Concept } from "../lib/concepts.ts";
import type { State } from "../lib/progress.ts";
import { orderStudyPath, recommend } from "../lib/study-path.ts";

const concepts = getConcepts();
const today = "2026-12-12";
const state = (concept_id: string, next_review_date = "2026-12-13"): State => ({
  concept_id,
  first_reviewed_at: new Date("2026-12-11T04:00:00Z"),
  last_reviewed_at: new Date("2026-12-11T04:00:00Z"),
  next_review_date,
  rule_version: "fixed-1-3-7-v1",
});

test("첫 학습은 후속 개념의 조건을 가장 많이 채우는 선행 개념을 추천한다", () => {
  const first = recommend(concepts, [], today);
  assert.equal(first?.concept.id, "transaction");
  assert.match(first?.reason ?? "", /후속 개념 4개/);

  const second = recommend(concepts, [state("transaction"), state("http-idempotency")], today);
  assert.ok(second);
  assert.ok(second.concept.relations.some(relation => relation.type === "prerequisite" && relation.id === "transaction"));
  assert.match(second.reason, /선행 개념에 학습 기록이 있습니다/);
});

test("순환과 누락을 보류하고 관계가 정상인 경로를 이어서 추천한다", () => {
  const node = (id: string, ...prerequisites: string[]): Concept => ({
    ...concepts[0],
    id,
    relations: prerequisites.map(target => ({ type: "prerequisite", id: target })),
  });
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
