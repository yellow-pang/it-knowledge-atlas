---
{
  "id": "sql-grouping-sets",
  "name": "필요한 소계만 고르는 GROUPING SETS",
  "aliases": [
    "GROUPING SETS"
  ],
  "tags": [
    "다중 집계",
    "전체 합"
  ],
  "domains": [
    "database"
  ],
  "definition": "GROUPING SETS는 한 조회에서 어떤 열 조합별로 각각 집계할지 나열하는 SQL 구문입니다.",
  "summary": "지점별 매출과 결제 수단별 매출이 필요하다고 해서 모든 지점과 수단의 조합까지 계산해야 하는 것은 아닙니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-aggregate"
    },
    {
      "type": "related",
      "id": "sql-union"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/queries-table-expressions.html#QUERIES-GROUPING-SETS",
      "title": "PostgreSQL 18 · GROUPING SETS, CUBE, ROLLUP",
      "scope": "열 묶음을 각각 집계하는 동작과 빈 묶음의 의미",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "학년 세 개와 동아리 네 개가 모두 자료에 나옵니다. 학년별, 동아리별, 전체를 각각 한 번 집계하면 결과는 몇 행입니까?",
    "answer": "3행과 4행, 전체 1행으로 여덟 행입니다. 학년과 동아리를 동시에 기준으로 한 집계는 포함되지 않습니다."
  }
}
---

북점 카드 4건, 북점 현금 1건, 남점 카드 2건의 판매 자료가 있습니다. 결제 한 건마다 한 행을 저장했다면 입력은 일곱 행입니다.

GROUP BY GROUPING SETS ((branch), (method), ())로 나누고 COUNT(*)를 구합니다. 첫 묶음에서는 북점 5건과 남점 2건, 둘째에서는 카드 6건과 현금 1건이 나옵니다. 빈 괄호는 전체를 한 그룹으로 보아 7건을 냅니다.

총 다섯 행을 모두 합치면 21건입니다. 같은 거래가 지점, 수단, 전체에 한 번씩 포함됐기 때문입니다. 이 행들을 다시 합산해 실제 거래 수라고 해석하면 안 됩니다.

특정 지점에서 카드로 결제한 수까지 묻는다면 지점과 결제 수단을 한 괄호 안에 함께 넣은 묶음이 필요합니다.
