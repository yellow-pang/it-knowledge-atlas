---
{
  "id": "index-only-scan",
  "name": "인덱스 전용 스캔",
  "aliases": [
    "Index Only Scan",
    "커버링 인덱스",
    "Covering Index"
  ],
  "tags": [
    "INCLUDE",
    "가시성 맵",
    "Heap Fetches"
  ],
  "domains": [
    "database"
  ],
  "definition": "인덱스 전용 스캔은 조회에 필요한 열 값을 인덱스에서 얻고, 가능하면 원본 표에서 행을 다시 읽는 과정도 생략하는 접근 방식입니다.",
  "summary": "반환할 열을 인덱스에 추가해도 PostgreSQL은 현재 트랜잭션에서 그 행을 볼 수 있는지 확인해야 합니다. 최근에 바뀐 표에서는 실행 계획에 이 방식이 표시돼도 원본을 다시 방문할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "query-plan"
    },
    {
      "type": "prerequisite",
      "id": "mvcc"
    },
    {
      "type": "related",
      "id": "multicolumn-index"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 11.9 Index-Only Scans and Covering Indexes",
      "url": "https://www.postgresql.org/docs/18/indexes-index-only-scans.html",
      "checked": "2026-12-12",
      "scope": "인덱스 전용 스캔의 물리적 조건, INCLUDE 열과 가시성 맵"
    },
    {
      "title": "PostgreSQL 18 · 14.1 Using EXPLAIN",
      "url": "https://www.postgresql.org/docs/18/using-explain.html",
      "checked": "2026-12-12",
      "scope": "Index Only Scan의 실제 실행 정보와 Heap Fetches"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "도서 번호로 제목을 찾습니다. B 트리의 키는 도서 번호이고 제목은 INCLUDE로 담았습니다. 실행 결과에 Index Only Scan과 Heap Fetches 6회가 함께 보입니다. 제목이 빠졌다고 결론 내릴 수 있을까요? 상세 설명 열까지 조회하면 어떨까요?",
    "answer": "제목이 있어도 행의 가시성을 확인하러 원본을 방문할 수 있습니다. 상세 설명이 이 인덱스에 없으면 그 값까지 이 인덱스만으로 얻을 수 없습니다."
  },
  "comparisonTable": {
    "caption": "열을 추가하는 두 방법",
    "columns": [
      "방법",
      "번호로 정렬한 인덱스에서 등급의 역할"
    ],
    "rows": [
      [
        "두 번째 키로 추가",
        "같은 번호 안에서 등급 순서도 정함"
      ],
      [
        "INCLUDE로 추가",
        "순서에 관여하지 않고 값만 보관"
      ]
    ]
  }
}
---

회원 번호와 등급을 목록에 표시합니다. 회원 번호에만 인덱스가 있으면 번호를 찾고도 등급을 읽기 위해 원본 표로 가야 합니다.

PostgreSQL의 B 트리 인덱스에 INCLUDE로 등급을 함께 넣습니다. 정렬과 탐색의 기준은 회원 번호이고, 등급은 찾은 뒤 바로 돌려주기 위해 보관한 값입니다.

데이터베이스는 같은 행의 여러 버전 중 현재 트랜잭션이 볼 수 있는 버전을 구별합니다. 원본 표를 나눈 저장 단위인 페이지마다 모든 행을 누구나 볼 수 있는 상태인지 가시성 맵에 표시합니다.

해당 표시가 있으면 인덱스의 값으로 결과를 만들 수 있습니다. 표시가 없으면 원본을 방문해 확인합니다. 등급이 자주 바뀌는 표라면 인덱스에 열을 더한 비용과 실제로 줄어든 원본 방문 수를 함께 비교합니다.
