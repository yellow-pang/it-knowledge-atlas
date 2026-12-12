import assert from "node:assert/strict";
import { test } from "node:test";
import { createRelationIndex, relationLabel } from "../lib/concept-relations.ts";
import { domainLabel } from "../lib/concepts.ts";

test("중복 참조를 한 대상에 모으고 선행·후속 및 관련·비교의 원래 방향을 보존한다", () => {
  const index = createRelationIndex([
    { id: "a", name: "A", domains: ["ai"], relations: [
      { type: "prerequisite", id: "b" }, { type: "related", id: "b" }, { type: "related", id: "b" },
    ] },
    { id: "b", name: "B", domains: ["database", "network"], relations: [
      { type: "related", id: "a" }, { type: "compare", id: "a" },
    ] },
    { id: "c", name: "C", domains: ["network"], relations: [] },
  ], domainLabel);
  assert.deepEqual(index.get("a")!.links, [{
    target: { id: "b", name: "B", domains: ["데이터베이스", "네트워크"] },
    relations: ["prerequisite", "related-both", "compare-in"],
  }]);
  assert.deepEqual(index.get("b")!.links[0].relations.map(relationLabel), ["후속", "관련 · 서로 참조", "비교 · 현재 글에서 참조"]);
  assert.deepEqual(index.get("c")!.links, []);
});

test("여러 선행 글이 같은 글로 이어지고 순환해도 한 단계의 직접 이웃만 돌려준다", () => {
  const prerequisites = { a: ["b", "c"], b: ["d"], c: ["d"], d: ["b"] };
  const nodes = Object.entries(prerequisites).map(([id, before]) => ({
    id, name: id, domains: ["database"],
    relations: before.map(id => ({ type: "prerequisite" as const, id })),
  }));
  const index = createRelationIndex(nodes, domainLabel);
  assert.deepEqual(index.get("a")!.links.map(link => link.target.id), ["b", "c"]);
  assert.deepEqual(index.get("d")!.links.map(link => [link.target.id, link.relations]), [
    ["b", ["prerequisite", "successor"]], ["c", ["successor"]],
  ]);
});
