import { test } from "node:test";
import assert from "node:assert/strict";
import { getExamData, getVerifiedExamConnections, parseExamData } from "../lib/exams.ts";
import { getConcepts } from "../lib/concepts.ts";
const source = { title: "공식", url: "https://example.com", checked: "2026-11-01", scope: "대조" };
const data = { tracks: [{id:"track", name:"종목", source}], syllabi: [{id:"old", trackId:"track", start:"2023-01-01", end:"2026-12-31", source, verification:"needs_review"}, {id:"new", trackId:"track", start:"2027-01-01", end:"2030-12-31", source, verification:"needs_review"}], areas: [{id:"area", syllabusId:"old", name:"영역", source, verification:"verified", review:"원문 대조 2026-11-01"}], areaRelations: [{conceptId:"one", areaId:"area", reason:"대조", verification:"verified", review:"대조 2026-11-01"}], papers: [{id:"paper", trackId:"track", session:137, year:2025, source, verification:"needs_review"}], questionRelations: [] };
const parse = (value: unknown) => parseExamData([{name:"시험.md", text:`---\n${JSON.stringify(value)}\n---\n본문`}], [{id:"one"}]);
test("실제 자료의 검증된 출제기준과 문제 위치를 검색과 상세에 연결한다", () => {
  const concepts = getConcepts();
  const exams = getExamData(concepts);
  const { areas, questions } = getVerifiedExamConnections(exams, "isolation-level");
  assert.deepEqual(areas.map(({ syllabus }) => [syllabus.start, syllabus.end]), [
    ["2023-01-01", "2026-12-31"], ["2027-01-01", "2030-12-31"],
  ]);
  assert.deepEqual(questions.map(({ paper }) => [paper.session, paper.period, paper.question]), [[137, 3, 4]]);
  assert.deepEqual(getVerifiedExamConnections(exams, "mvcc"), { areas: [], questions: [] });

  // 같은 기출을 두 관점에서 연습해도 출제기준 영역으로 자동 분류하지 않는다.
  const searchLinks = ["lexical-search", "semantic-search"].map((id) => {
    const connections = getVerifiedExamConnections(exams, id);
    assert.deepEqual(connections.areas, []);
    return connections.questions.find(({ paper }) =>
      paper.session === 140 && paper.period === 1 && paper.question === 6,
    );
  });
  const [lexical, semantic] = searchLinks;
  assert.ok(lexical && semantic);
  assert.equal(lexical.paper.id, semantic.paper.id);
  assert.notEqual(lexical.relation.reason, semantic.relation.reason);
});
test("버전 추가 시 기존 연결을 보존한다", () => { const d = parse(data); assert.equal(d.areaRelations[0].areaId, "area"); assert.equal(d.areas[0].syllabusId, "old"); assert.equal(d.syllabi.length, 2); });
test("중복과 잘못된 참조, 기간, 출처 및 검토를 거부한다", () => {
  for (const bad of [
    {...data, tracks:[...data.tracks, data.tracks[0]]},
    {...data, syllabi:[{...data.syllabi[0], trackId:"missing"}]},
    {...data, syllabi:[{...data.syllabi[0], end:"2022-01-01"}]},
    {...data, areas:[{...data.areas[0], syllabusId:"missing"}]},
    {...data, areaRelations:[{...data.areaRelations[0], conceptId:"missing"}]},
    {...data, areaRelations:[{...data.areaRelations[0], areaId:"missing"}]},
    {...data, areaRelations:[{...data.areaRelations[0], verification:"verified", review:""}]},
    {...data, areaRelations:[{...data.areaRelations[0], verification:["verified"], review:""}]},
    {...data, syllabi:[{...data.syllabi[0], verification:["needs_review"]}]},
    {...data, papers:[data.papers[0], {...data.papers[0], id:"other"}]},
    {...data, papers:[{...data.papers[0], source:{...source, url:"http://example.com"}}]},
    {...data, questionRelations:[{conceptId:"one", paperId:"missing", reason:"대조", verification:"draft"}]},
  ]) assert.throws(() => parse(bad), /시험 콘텐츠 검증 실패/);
});

test("미확인 출제기준, 영역, 문제지는 연결에서 제외한다", () => {
  assert.deepEqual(getVerifiedExamConnections(parse(data), "one").areas, []);
  const unverified = parse({
    ...data,
    syllabi: [{ ...data.syllabi[0], verification: "verified", review: "대조" }],
    areas: [{ ...data.areas[0], verification: "draft" }],
    questionRelations: [{ conceptId: "one", paperId: "paper", reason: "대조", verification: "verified", review: "대조" }],
  });
  assert.deepEqual(getVerifiedExamConnections(unverified, "one"), { areas: [], questions: [] });
});
