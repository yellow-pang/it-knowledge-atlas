import assert from "node:assert/strict";
import { test } from "node:test";
import { getConcepts } from "../lib/concepts.ts";
import { checkTopicOrder, parseTopics } from "../lib/study-topics.ts";

const example = getConcepts()[0];
const first = { ...example, id: "start", domains: ["db", "web"], relations: [] };
const next = {
  ...example, id: "next", domains: ["db"],
  relations: [{ type: "prerequisite" as const, id: "start" }],
};
const concepts = [first, next];
const a = { id: "a", question: "어떤 값인가요?", conceptIds: ["start"] };
const b = { id: "b", question: "어디에 쓸까요?", conceptIds: ["next"] };

test("다른 분야에서 개념을 재사용하고 같은 분야의 중복과 잘못된 참조를 구분한다", () => {
  assert.deepEqual(parseTopics("web", [a], concepts), [a]);
  assert.throws(() => parseTopics("web", [b], concepts), /이 분야에 없는/);
  assert.throws(() => parseTopics("db", [a, { ...b, id: a.id }], concepts), /묶음 ID 중복/);
  assert.throws(() => parseTopics("db", [a, { ...a, id: "b" }], concepts), /개념 중복/);
  assert.throws(() => parseTopics("db", [{ ...a, question: " " }], concepts), /질문/);
});

test("다른 묶음과 미분류 글까지 선행을 검사하되 외부 분야의 선행은 허용한다", () => {
  const check = (list: typeof a[]) => checkTopicOrder(new Map([["db", list]]), concepts);
  check([a, b]);
  assert.throws(() => check([b, a]), /next 앞에 선행 개념 start/);
  assert.throws(() => check([b]), /next 앞에 선행 개념 start/);
  checkTopicOrder(new Map([["db", [b]]]), [{ ...first, domains: ["web"] }, next]);
});
