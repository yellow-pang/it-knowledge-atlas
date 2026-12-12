import assert from "node:assert/strict";
import { test } from "node:test";
import { searchConcepts } from "../lib/concept-search.ts";
import { getConcepts } from "../lib/concepts.ts";

test("제목 전체·일부, 별칭·태그 전체·일부, 본문 순으로 각 개념을 한 번 찾는다", () => {
  const concepts = [
    { id: "a", name: "격리 수준", body: "Read\nCommitted를 설명한다." },
    { id: "b", name: "Read Committed 사례", body: "예시" },
    { id: "c", name: "Read Committed", body: "READ COMMITTED 정의" },
    { id: "d", name: "비교", aliases: ["Read Committed 격리"], tags: ["Read Committed"], body: "Read Committed 비교" },
    { id: "e", name: "정의", aliases: ["Read Committed 정의"], body: "예시" },
    { id: "f", name: "읽기", aliases: ["Read Committed"], body: "예시" },
  ];
  const matches = searchConcepts(concepts, "  rEAd   committed  ");
  assert.deepEqual(matches.map(m => [m.concept.id, m.titleMatch, m.excerpt]), [
    ["c", "exact", "READ COMMITTED 정의"], ["b", "partial", ""],
    ["d", undefined, "Read Committed 비교"], ["f", undefined, ""], ["e", undefined, ""],
    ["a", undefined, "Read Committed를 설명한다."],
  ]);
  assert.deepEqual(matches[2].aliasMatches, [{ value: "Read Committed 격리", match: "partial" }]);
  assert.deepEqual(matches[2].tagMatches, [{ value: "Read Committed", match: "exact" }]);
  assert.equal(searchConcepts(concepts, "격리".normalize("NFD"))[0].concept.id, "a");
  assert.deepEqual(searchConcepts(concepts, "   "), []);
});

test("실제 개념의 별칭과 태그가 검색 결과에 근거로 표시된다", () => {
  const concepts = getConcepts();
  const [alias] = searchConcepts(concepts, "다중 버전 동시성 제어");
  assert.equal(alias.concept.id, "mvcc");
  assert.equal(alias.aliasMatches[0].match, "exact");
  const [tag] = searchConcepts(concepts, "계좌");
  assert.equal(tag.concept.id, "transaction");
  assert.deepEqual(tag.tagMatches, [{ value: "계좌 이체", match: "partial" }]);
});
