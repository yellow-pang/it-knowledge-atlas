---
{
  "id": "sql-coalesce",
  "name": "COALESCE와 대체값",
  "aliases": [
    "COALESCE"
  ],
  "tags": [
    "널 처리",
    "기본값"
  ],
  "domains": [
    "database"
  ],
  "definition": "COALESCE는 나열한 식에서 NULL이 아닌 첫 값을 반환하는 SQL 표현식입니다.",
  "summary": "할인 가격이 없으면 정가를 보여 주되 무료 상품은 0원을 유지해야 합니다. 어떤 값을 먼저 쓸지 순서를 정하면 한 식으로 두 경우를 처리할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-null"
    },
    {
      "type": "related",
      "id": "sql-case"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/functions-conditional.html",
      "title": "PostgreSQL 18 · Conditional Expressions",
      "scope": "왼쪽부터 첫 번째 NULL 아닌 값을 고르는 규칙과 인수의 공통 자료형",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "별명, 실명, ‘익명’ 순으로 표시합니다. 별명이 빈 문자열이고 실명이 ‘서연’인 PostgreSQL 행에서 COALESCE는 무엇을 고를까요?",
    "answer": "빈 문자열도 값이므로 빈 문자열이 선택됩니다. 빈 문자열도 미입력으로 취급하려면 먼저 그 값을 NULL로 바꿔야 합니다."
  }
}
---

강좌 수강료를 표시합니다. 개인별 할인가, 행사 가격, 정가를 이 순서로 우선합니다. 세 가격은 모두 같은 통화의 숫자이고 가격 미정은 NULL로 기록했습니다.

SELECT COALESCE(NULL, 0, 30000)을 실행하면 0이 나옵니다. 개인별 할인가는 비었지만 행사 가격 0원은 정해진 값입니다. 뒤에 정가가 있어도 선택은 여기서 끝납니다.

모든 값이 NULL이면 결과도 NULL입니다. 이때 마지막에 무조건 0을 덧붙이면 가격 미정인 상품까지 무료로 안내합니다. 미정 안내는 화면에서 별도로 처리하는 편이 이 규칙에 맞습니다.

가격 열을 직접 바꾼 것은 아닙니다. 할인가가 실제로 입력된 건수를 세려면 대체한 결과 대신 원래 열을 확인합니다.
