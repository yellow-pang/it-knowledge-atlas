---
{
  "id": "database-index",
  "name": "데이터베이스 인덱스",
  "aliases": [
    "Index",
    "색인",
    "DB 인덱스"
  ],
  "tags": [
    "전체 스캔",
    "조회 성능"
  ],
  "domains": [
    "database"
  ],
  "definition": "인덱스는 열의 값을 단서로 조건에 맞는 행을 빨리 찾도록 테이블과 함께 관리하는 자료구조입니다.",
  "summary": "십만 권 중 제목이 ‘달’인 두 권을 자주 찾는다면 제목 인덱스가 도움이 될 수 있습니다. 대신 책을 추가하거나 제목을 바꿀 때 인덱스도 관리해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-select"
    },
    {
      "type": "prerequisite",
      "id": "sql-changes"
    },
    {
      "type": "related",
      "id": "binary-search"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 11.1 인덱스 소개",
      "url": "https://www.postgresql.org/docs/18/indexes-intro.html",
      "checked": "2026-12-12",
      "scope": "일부 행 탐색과 인덱스 유지 비용"
    },
    {
      "title": "PostgreSQL 18 · 14.1 실행 계획",
      "url": "https://www.postgresql.org/docs/18/using-explain.html",
      "checked": "2026-12-12",
      "scope": "예상 비용에 따른 순차·인덱스 접근 선택"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "제목으로 두 권만 찾는 조회와 장서 대부분을 읽는 조회에서 제목 인덱스의 이득이 왜 다를까요? 새 책을 넣는 비용도 설명해 보세요.",
    "answer": "일부만 찾으면 읽을 행을 크게 줄일 수 있습니다. 대부분을 읽으면 표를 순서대로 읽는 편이 나을 수 있고, 새 책을 넣을 때는 인덱스 항목도 추가해야 합니다."
  }
}
---

제목을 찾을 별도 구조가 없다면 책 표를 처음부터 끝까지 읽으며 각 제목을 확인할 수 있습니다. 두 권을 찾은 뒤에도 같은 제목이 더 있는지 확인해야 합니다.

제목 인덱스가 있으면 데이터베이스는 ‘달’에 해당하는 항목을 찾아 필요한 행으로 접근할 수 있습니다. 같은 제목이 여러 번 등장해도 일반 인덱스를 만들 수 있습니다.

대부분의 책을 읽어야 하는 조건이라면 인덱스를 거쳐 여러 곳의 행을 읽는 것보다 표를 차례로 읽는 편이 더 저렴할 수 있습니다. PostgreSQL은 예상 비용을 비교해 방법을 선택합니다.

새 책을 등록하면 표와 제목 인덱스에 모두 반영해야 합니다. 찾는 일이 드물고 변경이 잦다면 조회에서 아낀 비용이 유지 비용만큼 큰지 살펴보세요.
