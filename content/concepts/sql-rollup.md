---
{
  "id": "sql-rollup",
  "name": "계층별 소계를 만드는 ROLLUP",
  "aliases": [
    "ROLLUP"
  ],
  "tags": [
    "계층 집계",
    "소계"
  ],
  "domains": [
    "database"
  ],
  "definition": "ROLLUP은 나열한 집계 기준에서 오른쪽 기준을 하나씩 덜어 가며 상위 수준 소계와 전체를 만듭니다.",
  "summary": "시도와 시군구처럼 각 단계가 포함 관계일 때 유용합니다. 어느 열을 먼저 쓰느냐에 따라 중간 소계의 뜻이 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-grouping-sets"
    },
    {
      "type": "related",
      "id": "sql-null"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/queries-table-expressions.html#QUERIES-GROUPING-SETS",
      "title": "PostgreSQL 18 · GROUPING SETS, CUBE, ROLLUP",
      "scope": "오른쪽 열부터 차례로 줄여 접두 열 집합을 만드는 규칙",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "연도와 월을 사용해 연월별, 연도별, 전체의 세 수준을 원합니다. 월은 1부터 12까지 반복됩니다. 어떤 순서로 적을까요?",
    "answer": "ROLLUP(year, month)로 둡니다. 반대로 적으면 중간에 연도 구분이 사라져 서로 다른 해의 같은 달이 합쳐집니다."
  }
}
---

물류센터 두 곳에 창고가 있습니다. 동부에는 A와 B, 서부에는 A라는 창고가 있습니다. 창고 이름은 센터 안에서만 고유합니다. 세 창고의 재고는 각각 10개, 20개, 7개입니다.

GROUP BY ROLLUP(center, room)으로 재고를 더하면 센터와 창고를 모두 구별한 세 행이 나옵니다. 창고 기준을 덜어 낸 동부 30개와 서부 7개의 두 소계, 전체 37개도 나옵니다.

반대로 ROLLUP(room, center)는 중간 단계에서 센터를 지웁니다. 동부 A와 서부 A가 한데 묶여 A라는 이름에 17개가 잡힙니다. 각 창고가 어느 센터 소속인지가 사라진 결과입니다.

따라서 상세 열의 모양만 보고 결정하지 말고, 보고서에서 어떤 열을 남긴 채 합계를 읽을지 먼저 적습니다.
