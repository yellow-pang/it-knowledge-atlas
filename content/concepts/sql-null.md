---
{
  "id": "sql-null",
  "name": "SQL의 NULL",
  "aliases": [
    "NULL",
    "IS NULL",
    "널"
  ],
  "tags": [
    "미정",
    "세 값 논리",
    "IS NOT NULL"
  ],
  "domains": [
    "database"
  ],
  "definition": "NULL은 SQL에서 그 자리에 알려진 값이 없음을 나타내는 표시입니다.",
  "summary": "가격이 0원이면 무료라고 답할 수 있지만 아직 가격을 모르면 무료인지 판단할 수 없습니다. 이 차이는 조건으로 행을 거를 때 드러납니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-select"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 9.2 비교 함수와 연산자",
      "url": "https://www.postgresql.org/docs/18/functions-comparison.html",
      "checked": "2026-12-12",
      "scope": "일반 비교의 미정 결과, IS NULL과 IS NOT NULL"
    },
    {
      "title": "PostgreSQL 18 · 2.5 테이블 조회",
      "url": "https://www.postgresql.org/docs/18/tutorial-select.html",
      "checked": "2026-12-12",
      "scope": "WHERE에서 참인 행만 반환"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "가격이 0원, 8천 원, NULL인 세 행에서 0과 같은 행과 다른 행을 모두 모아도 왜 두 행뿐일까요? 빠진 행을 찾는 조건도 말해 보세요.",
    "answer": "NULL을 0과 비교하면 같음과 다름 모두 미정입니다. WHERE는 참만 남기므로 빠진 한 행은 price IS NULL로 찾습니다."
  }
}
---

책 세 권의 가격이 각각 0원, 8천 원, 미정입니다. 미정인 책의 price에는 NULL을 둡니다. 이 표에서는 NULL을 ‘아직 조사하지 않음’이라는 뜻으로 쓰기로 했습니다.

WHERE price = 0은 무료인 한 권만 남깁니다. WHERE price <> 0은 8천 원인 한 권만 남깁니다. 가격이 미정이면 두 비교 모두 결과를 알 수 없습니다. WHERE는 참인 행만 통과시킵니다.

기본 설정의 PostgreSQL에서 price = NULL 역시 참이 되지 않습니다. 미정인 책을 골라 가격을 조사하려면 WHERE price IS NULL을 씁니다.

조사를 끝낸 책을 셀 때는 price IS NOT NULL로 고릅니다. 값이 있는 0원도 포함하므로 두 권입니다.
