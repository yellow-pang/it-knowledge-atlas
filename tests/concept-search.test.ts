import assert from "node:assert/strict";
import { test } from "node:test";
import { createSearchIndex } from "../lib/concept-search.ts";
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
  const search = createSearchIndex(concepts);
  const matches = search("  rEAd   committed  ");
  assert.deepEqual(matches.map(m => [m.concept.id, m.titleMatch, m.excerpt]), [
    ["c", "exact", "READ COMMITTED 정의"], ["b", "partial", ""],
    ["d", undefined, "Read Committed 비교"], ["f", undefined, ""], ["e", undefined, ""],
    ["a", undefined, "Read Committed를 설명한다."],
  ]);
  assert.deepEqual(matches[2].aliasMatches, [{ value: "Read Committed 격리", match: "partial" }]);
  assert.deepEqual(matches[2].tagMatches, [{ value: "Read Committed", match: "exact" }]);
  assert.equal(search("격리".normalize("NFD"))[0].concept.id, "a");
  assert.deepEqual(search("   "), []);
});

test("실제 개념의 별칭과 태그가 검색 결과에 근거로 표시된다", () => {
  const concepts = getConcepts();
  const search = createSearchIndex(concepts);
  const [alias] = search("다중 버전 동시성 제어");
  assert.equal(alias.concept.id, "mvcc");
  assert.equal(alias.aliasMatches[0].match, "exact");
  const [tag] = search("계좌");
  assert.equal(tag.concept.id, "transaction");
  assert.deepEqual(tag.tagMatches, [{ value: "계좌 이체", match: "partial" }]);
});

test("색인 조각의 위치와 필드가 다른 오탐을 제거하고 한 글자 검색도 지원한다", () => {
  const search = createSearchIndex([
    { id: "a", name: "가나", aliases: ["나다"], body: "가나 라나다" },
    { id: "b", name: "나", body: "가나다 가나다" },
  ]);
  assert.deepEqual(search("가나다").map(m => m.concept.id), ["b"]);
  assert.deepEqual(search("나").map(m => m.concept.id), ["b", "a"]);
  assert.deepEqual(search("가다"), []);
});
