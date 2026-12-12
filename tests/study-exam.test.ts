import assert from "node:assert/strict";
import { test } from "node:test";
import { getConcepts } from "../lib/concepts.ts";
import { getExamData } from "../lib/exams.ts";
import { getExamScope } from "../lib/study-exam.ts";

test("버전별 범위에서 확인된 개념을 영역마다 보여 주고 전체에서는 한 번 집계한다", () => {
  const concepts = getConcepts();
  const exams = getExamData(concepts);
  const old = "information-management-2023-2026";
  const next = "information-management-2027-2030";
  const evidence = exams.areaRelations[0];
  const additionalConnections = [
    { ...evidence, conceptId: "isolation-level", areaId: "im-2023-data-processing" },
    { ...evidence, conceptId: "transaction", areaId: "im-2027-data-processing" },
    { ...evidence, conceptId: "mvcc", areaId: "im-2023-data-processing", verification: "needs_review" as const },
  ];
  const fixture = { ...exams, areaRelations: [...exams.areaRelations, ...additionalConnections] };

  const oldScope = getExamScope(fixture, concepts, old);
  assert.deepEqual([...oldScope.linkedConceptIds], ["isolation-level"]);
  assert.deepEqual(
    [...oldScope.linksByArea].map(([area, links]) => [area, links.map(({ concept }) => concept.id)]),
    [
      ["im-2023-dbms-distributed-files", ["isolation-level"]],
      ["im-2023-data-processing", ["isolation-level"]],
    ],
  );

  const nextScope = getExamScope(fixture, concepts, next);
  assert.deepEqual([...nextScope.linkedConceptIds], ["isolation-level", "transaction"]);
  assert.deepEqual([...nextScope.linksByArea.keys()], ["im-2027-dbms-distributed-files", "im-2027-data-processing"]);
});
