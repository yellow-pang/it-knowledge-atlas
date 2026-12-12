---
{
  "id": "sql-order-limit",
  "name": "정렬과 결과 개수 제한",
  "aliases": [
    "ORDER BY",
    "LIMIT"
  ],
  "tags": [
    "동점",
    "정렬 기준"
  ],
  "domains": [
    "database"
  ],
  "definition": "ORDER BY는 결과 행의 순서를 정하고 LIMIT은 돌려줄 행 수의 상한을 정합니다.",
  "summary": "가장 싼 책 한 권을 고를 때 최저가가 두 권이면 가격만으로는 한 권을 확정할 수 없습니다. 동점일 때 먼저 고를 기준을 하나 더 둡니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-select"
    },
    {
      "type": "prerequisite",
      "id": "primary-key"
    },
    {
      "type": "related",
      "id": "sorting"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 7.5 정렬",
      "url": "https://www.postgresql.org/docs/18/queries-order.html",
      "checked": "2026-12-12",
      "scope": "여러 기준의 적용 순서와 ASC·DESC"
    },
    {
      "title": "PostgreSQL 18 · 7.6 결과 제한",
      "url": "https://www.postgresql.org/docs/18/queries-limit.html",
      "checked": "2026-12-12",
      "scope": "LIMIT의 상한과 유일한 순서가 필요한 이유"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "최저가가 같은 11번과 12번 중 큰 번호를 한 권만 고르려면 어떤 순서와 제한을 쓸까요?",
    "answer": "가격은 오름차순, 동점이면 번호는 내림차순입니다. ORDER BY price ASC, id DESC LIMIT 1로 12번을 고릅니다."
  }
}
---

11번과 12번은 각각 8천 원이고 13번은 1만 원입니다. 가격과 번호가 모두 채워져 있고 도서 번호는 기본 키입니다.

LIMIT 1만 쓰면 최대 한 행을 얻을 뿐 가장 싼 책이라는 근거가 없습니다. ORDER BY price ASC를 붙이면 낮은 가격이 먼저 오지만 같은 가격 안에서 어느 책이 앞설지는 정해지지 않습니다.

ORDER BY price ASC, id ASC LIMIT 1은 가격이 같으면 작은 번호를 먼저 고릅니다. 이 자료에서는 11번입니다. 두 번째 기준만 DESC로 바꾸면 큰 번호가 앞서서 12번입니다.

자료가 같을 때 매번 같은 한 권을 보여 주고 싶다면 마지막 기준까지 같은 두 행이 남는지 확인하세요.
