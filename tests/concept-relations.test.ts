import assert from "node:assert/strict";
import { test } from "node:test";
import { connections } from "../lib/concept-relations.ts";
import type { Relation } from "../lib/concepts.ts";

test("중복 참조를 한 대상에 모으고 선행·후속 및 관련·비교의 원래 방향을 보존한다", () => {
  const a = { id: "a", name: "A", relations: [
    { type: "prerequisite", id: "b" }, { type: "related", id: "b" }, { type: "related", id: "b" },
  ] satisfies Relation[] };
  const b = { id: "b", name: "B", relations: [
    { type: "related", id: "a" }, { type: "compare", id: "a" },
  ] satisfies Relation[] };
  const c = { id: "c", name: "C", relations: [] };
  const nodes = [a, b, c];
  assert.deepEqual(connections(a, nodes), [{ target: b, reasons: ["선행", "관련 · 서로 참조", "비교 · 현재 글을 참조"] }]);
  assert.deepEqual(connections(b, nodes), [{ target: a, reasons: ["후속", "관련 · 서로 참조", "비교 · 현재 글에서 참조"] }]);
  assert.deepEqual(connections(c, nodes), []);
});
