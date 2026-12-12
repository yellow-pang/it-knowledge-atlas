---
{
  "id": "query-plan",
  "name": "쿼리 실행 계획",
  "aliases": [
    "EXPLAIN",
    "Execution Plan",
    "실행 계획",
    "실행계획"
  ],
  "tags": [
    "Seq Scan",
    "Index Scan",
    "예상 비용"
  ],
  "domains": [
    "database"
  ],
  "definition": "쿼리 실행 계획은 데이터베이스가 요청한 결과를 얻기 위해 어떤 작업을 어떤 순서로 수행할지 정한 절차입니다.",
  "summary": "인덱스를 만든 뒤 실제로 그 인덱스를 쓰는지 궁금하다면 PostgreSQL에서 EXPLAIN으로 조회 계획을 확인합니다. 예상 행 수와 실제 행 수는 다를 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-index"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 14.1.1·2 EXPLAIN",
      "url": "https://www.postgresql.org/docs/18/using-explain.html",
      "checked": "2026-12-12",
      "scope": "스캔 노드, 출력 행 수 추정, ANALYZE의 실행과 부작용"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "제목 인덱스가 있는데 EXPLAIN에 Seq Scan과 rows=2가 보입니다. 읽는 방식과 숫자의 의미, 실제 행 수를 확인할 때 주의할 점은 무엇일까요?",
    "answer": "표를 순차로 훑는 계획이며 2는 예상 출력 행 수입니다. EXPLAIN ANALYZE는 실제 실행하므로 실습용 조회에서 예상과 실제를 비교합니다."
  }
}
---

도서 제목으로 찾는 SELECT 앞에 EXPLAIN을 붙입니다. 계획의 아래쪽에서 표를 읽는 단계를 찾습니다. Seq Scan은 표를 순차로 훑고 Index Scan은 인덱스를 이용해 행을 찾습니다.

표가 아주 작으면 인덱스가 있어도 순차 탐색을 고를 수 있습니다. 인덱스가 있는지와 이번 조회에서 선택했는지는 따로 확인해야 합니다.

어떤 단계에 rows=2가 보이면 그 단계가 내보낼 것으로 예상한 행이 두 개라는 뜻입니다. 읽어 본 모든 행의 수나 실제 결과가 두 행이라는 보장은 없습니다.

EXPLAIN ANALYZE는 문장을 실제로 실행해 측정값도 보여 줍니다. 변경문이라면 데이터도 바뀔 수 있습니다. 처음 비교할 때는 실습용 표에서 단순 조회를 사용하세요.
