---
{
  "id": "keyset-pagination",
  "name": "마지막 키로 다음 쪽 읽기",
  "aliases": [
    "Keyset Pagination",
    "키셋 페이지네이션",
    "시크 방식"
  ],
  "tags": [
    "정렬 키",
    "페이지 경계",
    "OFFSET"
  ],
  "domains": [
    "database"
  ],
  "definition": "키셋 페이지 나누기는 앞쪽에서 마지막으로 본 행의 정렬 값을 기억해 두고, 그 값보다 뒤에 오는 행부터 다음 목록을 읽는 방법입니다.",
  "summary": "가격이 같은 책이 있으면 가격만 기억해서는 다음 쪽을 정확히 열 수 없습니다. 가격과 고유한 번호를 함께 정렬에 쓰고 마지막 두 값을 다음 조회의 경계로 넘깁니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-order-limit"
    },
    {
      "type": "related",
      "id": "multicolumn-index"
    },
    {
      "type": "related",
      "id": "primary-key"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 7.6 LIMIT and OFFSET",
      "url": "https://www.postgresql.org/docs/18/queries-limit.html",
      "checked": "2026-12-12",
      "scope": "유일한 정렬 순서의 필요성과 건너뛰는 행의 계산 비용"
    },
    {
      "title": "PostgreSQL 18 · 9.25.5 Row Constructor Comparison",
      "url": "https://www.postgresql.org/docs/18/functions-comparisons.html",
      "checked": "2026-12-12",
      "scope": "여러 값을 묶어 부등호로 비교할 때 왼쪽부터 순차적으로 판정하는 방식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "가격과 번호를 모두 오름차순으로 정렬한 결과가 (5, 1), (5, 2), (5, 4), (6, 3)입니다. 값은 변하지 않고 한 쪽에 두 행씩 봅니다. 다음 쪽을 price > 5로 조회하면 어느 행을 놓치며, 어떤 조건으로 고칠까요?",
    "answer": "가격이 같은 (5, 4)가 빠집니다. (price, id) > (5, 2)로 바꾸고 같은 정렬 순서로 두 행을 받으면 (5, 4), (6, 3)이 남습니다."
  }
}
---

기록 목록을 한 번에 세 건씩 봅니다. 날짜와 기록 번호를 모두 오름차순으로 정렬하고 두 열에 빈 값은 없습니다. 날짜가 같은 때에는 고유한 번호가 작은 행이 먼저입니다.

첫 쪽에 2일의 3번 기록과 4일의 5번, 7번 기록이 나왔습니다. 마지막으로 본 값은 (4일, 7번)입니다. 다음 쪽에서는 날짜가 4일보다 늦거나, 같은 4일이면서 번호가 7보다 큰 행만 후보로 삼습니다.

PostgreSQL은 열 두 개를 묶은 비교식으로 이 조건을 표현할 수 있습니다. 4일의 9번과 5일의 1번은 모두 경계 뒤에 있습니다. 날짜만 4일보다 커야 한다고 쓰면 9번을 놓칩니다.

OFFSET으로 앞의 수많은 행을 건너뛰는 대신 순서가 맞는 인덱스에서 경계 뒤를 찾을 수 있습니다. 다만 목록을 읽는 사이 이미 본 행의 정렬 값이 경계 뒤로 바뀌면 그 행을 다시 볼 수 있습니다.
