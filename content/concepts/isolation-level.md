---
{
  "id": "isolation-level",
  "name": "트랜잭션 격리 수준",
  "domains": [
    "database"
  ],
  "definition": "격리 수준은 동시에 실행되는 트랜잭션이 서로의 변경을 어디까지 볼 수 있고 어떤 이상 현상을 허용하는지 정하는 기준입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "transaction"
    },
    {
      "type": "related",
      "id": "mvcc"
    },
    {
      "type": "related",
      "id": "acid"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 13.2 트랜잭션 격리",
      "url": "https://www.postgresql.org/docs/18/transaction-iso.html",
      "checked": "2026-12-12",
      "scope": "표 13.1의 네 수준과 PostgreSQL의 조회 시점, 직렬화 실패와 재시도"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 초안 작성, 본문과 회상 과제 수정, 비교표 작성, 공식 문서 대조를 수행함. 독립 검토 전.",
  "summary": "재고를 두 번 확인하는 사이 다른 주문이 처리되면 두 조회 결과가 달라질 수 있습니다. 같은 시점의 재고를 기준으로 판단하려면 두 조회가 어떤 시점의 데이터를 읽는지 알아야 합니다.",
  "recall": {
    "question": "PostgreSQL에서 한 트랜잭션이 같은 재고 행을 두 번 조회하는 사이 다른 주문이 수량을 10개에서 9개로 바꾸고 커밋합니다. Read Committed와 Repeatable Read의 조회 결과와 이유를 비교해 보세요.",
    "answer": "Read Committed는 조회마다 새 스냅샷을 사용해 10개, 9개를 읽습니다. Repeatable Read는 같은 스냅샷을 유지해 두 번 모두 10개를 읽습니다."
  },
  "comparisonTable": {
    "caption": "다른 주문 커밋 전후의 재고 조회",
    "columns": ["격리 수준", "첫 조회", "두 번째 조회"],
    "rows": [
      ["Read Committed", "10개", "9개"],
      ["Repeatable Read", "10개", "10개"]
    ]
  }
}
---

한 트랜잭션에서 같은 상품의 재고를 일반 SELECT로 두 번 조회합니다. 처음에는 10개입니다. 두 번째 조회를 시작하기 전에 다른 주문이 수량을 9개로 바꾸고 커밋합니다. 조회하는 쪽은 재고를 수정하지 않습니다.

PostgreSQL의 기본값인 Read Committed에서는 조회마다 시작 시점에 보이는 데이터의 상태인 스냅샷을 새로 얻습니다. 두 번째 결과는 9개입니다. 이렇게 같은 행을 다시 읽을 때 다른 거래가 확정한 변경 때문에 값이 달라지는 현상을 반복 불가능 읽기라고 합니다.

Repeatable Read에서는 첫 조회 때 얻은 스냅샷을 두 번째 조회에도 사용합니다. 첫 조회 뒤에 다른 주문이 커밋한 변경은 보이지 않아 다시 10개를 읽습니다.

SQL 표준의 네 수준에는 Read Uncommitted와 Serializable도 있습니다. PostgreSQL에서 Read Uncommitted는 Read Committed처럼 동작해 다른 거래가 커밋하지 않은 값을 읽는 더티 읽기를 허용하지 않습니다.

모든 거래를 Serializable로 실행하면 커밋된 거래들의 결과는 이들을 어떤 순서로 하나씩 실행한 결과와 일치합니다. 직렬화 실패가 발생하면 트랜잭션 전체를 처음부터 다시 시도해야 합니다.
