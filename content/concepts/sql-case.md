---
{
  "id": "sql-case",
  "name": "SQL CASE 조건식",
  "aliases": [
    "CASE WHEN",
    "조건 분기식",
    "케이스 표현식"
  ],
  "tags": [
    "범위 분류",
    "첫 조건",
    "ELSE"
  ],
  "domains": [
    "database"
  ],
  "definition": "SQL의 CASE는 한 행에 여러 조건을 차례로 적용해 처음으로 참이 된 조건의 결과를 선택하는 식입니다.",
  "summary": "‘10일 이상’은 ‘3일 이상’에도 들어갑니다. 긴 연체를 따로 분류하고 싶으면 좁은 조건을 먼저 검사해야 합니다. 어느 조건에도 해당하지 않을 때의 표시도 정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-select"
    },
    {
      "type": "prerequisite",
      "id": "sql-null"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 9.18.1 CASE",
      "url": "https://www.postgresql.org/docs/18/functions-conditional.html",
      "checked": "2026-12-12",
      "scope": "조건 평가 순서와 ELSE를 생략했을 때의 결과"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "점수가 60점 이상이면 ‘통과’, 90점 이상이면 ‘우수’로 정한 순서대로 CASE에서 검사하고 ELSE를 생략했습니다. 95점과 50점의 결과는 무엇인가요? 95점을 ‘우수’로 표시하려면 어떻게 고치나요?",
    "answer": "95점은 첫 조건을 만족해 ‘통과’입니다. 50점에는 맞는 조건이 없어 NULL이 나옵니다. 90점 이상을 먼저 검사하고 다음에 60점 이상을 검사합니다."
  }
}
---

도서 대출 목록의 연체 일수를 안내 문구로 바꿔 봅니다. 여기서는 음수 없이 0 이상의 정수가 들어오고, 아직 계산하지 않은 값은 NULL이라고 합시다.

CASE WHEN days >= 10 THEN '장기 연체' WHEN days >= 3 THEN '반납 요청' ELSE '그 밖의 경우' END로 표시합니다. 12일인 행은 첫 조건에서 ‘장기 연체’가 정해집니다. 4일인 행은 두 번째 조건에서 ‘반납 요청’이 됩니다.

두 조건의 순서를 바꾸면 12일도 ‘반납 요청’입니다. 두 조건을 모두 만족해도 처음 참이 된 곳에서 결과가 정해지므로 ‘장기 연체’가 한 건도 나오지 않습니다.

NULL을 숫자와 비교한 결과는 참이 될 수 없어 이 예에서는 ‘그 밖의 경우’로 갑니다. 미계산 상태를 구별해야 한다면 WHEN days IS NULL THEN '계산 전'이라는 가지를 첫머리에 둡니다.
