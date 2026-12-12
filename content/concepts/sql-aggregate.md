---
{
  "id": "sql-aggregate",
  "name": "그룹별 집계와 COUNT",
  "aliases": [
    "GROUP BY",
    "COUNT",
    "HAVING",
    "집계 함수"
  ],
  "tags": [
    "그룹화",
    "건수"
  ],
  "domains": [
    "database"
  ],
  "definition": "집계 함수는 여러 행에서 하나의 결과를 계산하며 GROUP BY를 쓰면 그룹마다 따로 계산합니다.",
  "summary": "모든 회원의 대출 건수를 구할 때 대출이 없는 회원도 0으로 보여 줘야 합니다. 조인한 결과에서 어떤 열을 세는지가 중요합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-join"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 2.7 집계 함수",
      "url": "https://www.postgresql.org/docs/18/tutorial-agg.html",
      "checked": "2026-12-12",
      "scope": "GROUP BY와 WHERE·HAVING 적용 대상"
    },
    {
      "title": "PostgreSQL 18 · 9.21 집계 함수",
      "url": "https://www.postgresql.org/docs/18/functions-aggregate.html",
      "checked": "2026-12-12",
      "scope": "COUNT(*)의 행 수와 COUNT(표현식)의 NULL 제외"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "회원 표에 대출 표를 LEFT JOIN하고 회원 번호로 묶었습니다. 실제 대출 번호(loan_id)는 NULL일 수 없습니다. 대출이 없는 한 회원의 그룹에서 COUNT(*)와 COUNT(loan_id)는 각각 얼마일까요? 대출이 없는 그룹만 고를 조건도 말해 보세요.",
    "answer": "남겨 둔 한 행 때문에 COUNT(*)는 1입니다. 대출 번호는 NULL이므로 COUNT(loan_id)는 0입니다. 회원별로 묶어 HAVING COUNT(loan_id) = 0을 적용합니다."
  }
}
---

회원 표에 대출 표를 LEFT JOIN했습니다. 회원 7번에는 대출 번호 101과 102가 있고 8번에는 대출 번호가 NULL인 한 행이 있습니다. 실제 대출 번호는 기본 키여서 비어 있지 않습니다.

회원 번호로 GROUP BY를 하면 두 그룹이 생깁니다. COUNT(*)는 그룹의 모든 행을 세므로 7번은 2, 8번은 1입니다. 8번을 남기기 위해 생긴 한 행까지 센 셈입니다.

COUNT(loan_id)는 대출 번호가 NULL인 행을 세지 않습니다. 7번은 2, 8번은 0이 되어 실제 대출 건수와 맞습니다.

행을 묶기 전에 입력을 거르는 절은 WHERE입니다. 묶은 뒤 대출이 두 건 이상인 회원만 남기려면 HAVING COUNT(loan_id) >= 2로 그룹을 거릅니다.
