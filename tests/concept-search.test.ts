import assert from "node:assert/strict";
import { test } from "node:test";
import { searchConcepts } from "../lib/concept-search.ts";

test("제목 전체, 제목 일부, 본문 순으로 한 번씩 찾고 일치 근거를 남긴다", () => {
  const concepts = [
    { id: "a", name: "격리 수준", body: "Read\nCommitted를 설명한다." },
    { id: "b", name: "Read Committed 사례", body: "예시" },
    { id: "c", name: "Read Committed", body: "READ COMMITTED 정의" },
  ];
  const matches = searchConcepts(concepts, "  rEAd   committed  ");
  assert.deepEqual(matches.map(m => [m.id, m.titleMatch, m.excerpt]), [
    ["c", true, "READ COMMITTED 정의"], ["b", true, ""], ["a", false, "Read Committed를 설명한다."],
  ]);
  assert.equal(searchConcepts(concepts, "격리".normalize("NFD"))[0].id, "a");
  assert.deepEqual(searchConcepts(concepts, "   "), []);
});
