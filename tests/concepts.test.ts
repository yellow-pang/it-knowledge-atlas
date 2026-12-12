import { test } from "node:test";
import assert from "node:assert/strict";
import { getConcepts, parseConcepts } from "../lib/concepts.ts";

const base = { id: "one", name: "개념", domains: ["database"], definition: "정의", summary: "요약", recall: { question: "키워드는?", answer: "핵심" }, relations: [], examAreaIds: [], sources: [{ title: "출처", url: "https://example.com", checked: "2026-11-01", scope: "범위" }], verification: "needs_review", aiAssistance: "초안" };
const file = (data: unknown, body = "설명") => ({ name: "test.md", text: `---\n${JSON.stringify(data)}\n---\n${body}` });
test("실제 콘텐츠를 파싱하고 관계를 연결한다", () => { const concepts = getConcepts(); assert.ok(concepts.length >= 4); assert.ok(concepts.every(c => c.body && c.relations.every(r => concepts.some(target => target.id === r.id)))); });
test("누락, 잘못된 형식, 관계 유형과 본문을 검사한다", () => {
  assert.throws(() => parseConcepts([file({ ...base, name: "", domains: "database", relations: [{ type: "unknown", id: "one" }] }, "")]), /name:[\s\S]*domains:[\s\S]*relations:[\s\S]*본문/);
  assert.throws(() => parseConcepts([{ name: "bad.md", text: "---\n{broken}\n---\nbody" }]), /Front Matter/);
  assert.throws(() => parseConcepts([file({ ...base, summary: "", recall: { question: "", answer: "" } })]), /summary:[\s\S]*recall:/);
});
test("중복 ID와 끊어진 참조를 검사한다", () => {
  assert.throws(() => parseConcepts([{ ...file(base), name: "first.md" }, { ...file(base), name: "second.md" }]), /second\.md: 중복 ID one \(처음 정의: first\.md\)/);
  assert.throws(() => parseConcepts([file({ ...base, relations: [{ type: "related", id: "missing" }] })]), /test\.md: 존재하지 않는 개념 참조 missing/);
});
test("노트 한 편을 검증할 때 기존 개념의 ID로 중복과 참조를 확인한다", () => {
  const existing = new Map([["one", parseConcepts([file(base)])[0]]]);
  const draft = file({ ...base, id: "new", relations: [{ type: "related", id: "one" }] });
  assert.deepEqual(parseConcepts([draft], existing).map(c => c.id), ["new"]);
  assert.throws(() => parseConcepts([file(base)], existing), /중복 ID one/);
  assert.throws(() => parseConcepts([draft], new Map()), /존재하지 않는 개념 참조 one/);
});
test("파일명과 무관하게 ID로 관계를 연결한다", () => {
  const concepts = parseConcepts([
    { ...file({ ...base, relations: [{ type: "prerequisite", id: "two" }] }), name: "renamed.md" },
    { ...file({ ...base, id: "two" }), name: "unrelated-filename.md" },
  ]);
  assert.equal(concepts[0].relations[0].id, concepts[1].id);
});
test("출처와 검증 상태를 검사한다", () => {
  for (const sources of [[], [{ title: "출처", url: "http://example.com", checked: "2026-11-01", scope: "범위" }], [{ title: "출처", url: "https://example.com", checked: "2026-02-30", scope: "범위" }]]) {
    assert.throws(() => parseConcepts([file({ ...base, sources })]), /sources:/);
  }
  assert.throws(() => parseConcepts([file({ ...base, verification: "verified" })]), /검토 기록/);
  assert.throws(() => parseConcepts([file({ ...base, verification: "unknown" })]), /verification:/);
});
test("별칭과 태그는 선택 문자열 배열이다", () => {
  const [concept] = parseConcepts([file({ ...base, aliases: ["다른 이름"], tags: [] })]);
  assert.deepEqual(concept.aliases, ["다른 이름"]);
  assert.deepEqual(concept.tags, []);
  for (const key of ["aliases", "tags"]) {
    for (const value of ["다른 이름", null, ["   "], ["태그", 10]]) {
      assert.throws(() => parseConcepts([file({ ...base, [key]: value })]), new RegExp(`${key}:`));
    }
  }
});

test("비교표는 선택이며 열과 행의 셀 수가 일치해야 한다", () => {
  const table = {
    caption: "재고 조회 비교",
    columns: ["격리 수준", "첫 조회", "두 번째 조회"],
    rows: [["Read Committed", "10개", "9개"], ["Repeatable Read", "10개", "10개"]],
  };
  assert.equal(parseConcepts([file(base)])[0].comparisonTable, undefined);
  assert.deepEqual(parseConcepts([file({ ...base, comparisonTable: table })])[0].comparisonTable, table);
  for (const comparisonTable of [
    null,
    { ...table, caption: " " },
    { ...table, columns: ["격리 수준"], rows: [["Read Committed"]] },
    { ...table, rows: [] },
    { ...table, rows: [["Read Committed", "10개"]] },
    { ...table, rows: [["Read Committed", "10개", 9]] },
  ]) {
    assert.throws(() => parseConcepts([file({ ...base, comparisonTable })]), /test\.md: comparisonTable/);
  }
});

test("같은 대상을 비교하며 선행으로 삼을 수 있지만 자기 참조, 잘못된 유형과 동일 관계 중복은 거부한다", () => {
  const relation = { id: "two", type: "prerequisite" };
  const read = (...relations: unknown[]) => parseConcepts([file({ ...base, relations }), file({ ...base, id: "two" })]);
  read(relation, { ...relation, type: "compare" });
  assert.throws(() => read(relation, relation), /관계 중복/);
  assert.throws(() => read({ ...relation, id: "one" }), /자기 참조/);
  assert.throws(() => read({ ...relation, type: ["prerequisite"] }), /relations/);
});
