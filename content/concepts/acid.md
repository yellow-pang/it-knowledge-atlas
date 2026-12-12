---
{
  "id": "acid",
  "name": "ACID",
  "domains": [
    "database"
  ],
  "definition": "ACID는 트랜잭션이 갖춰야 할 원자성, 일관성, 격리성, 지속성을 뜻합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "transaction"
    },
    {
      "type": "related",
      "id": "isolation-level"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 부록 M 용어집",
      "url": "https://www.postgresql.org/docs/18/glossary.html",
      "checked": "2026-12-12",
      "scope": "ACID와 네 속성의 정의"
    },
    {
      "title": "PostgreSQL 18 · 3.4 트랜잭션",
      "url": "https://www.postgresql.org/docs/18/tutorial-transactions.html",
      "checked": "2026-12-12",
      "scope": "계좌 이체의 원자성, 중간 상태의 가시성, 커밋과 롤백"
    },
    {
      "title": "PostgreSQL 18 · 5.5 제약 조건",
      "url": "https://www.postgresql.org/docs/18/ddl-constraints.html",
      "checked": "2026-12-12",
      "scope": "한 행의 값에 적용하는 CHECK와 NOT NULL"
    },
    {
      "title": "PostgreSQL 18 · 28.4 비동기 커밋",
      "url": "https://www.postgresql.org/docs/18/wal-async-commit.html",
      "checked": "2026-12-12",
      "scope": "동기·비동기 커밋의 성공 응답 시점과 장애 시 유실 가능성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 초안 작성, 본문과 회상 과제 수정, 공식 문서 대조를 수행함. 독립 검토 전.",
  "summary": "출금과 입금을 한꺼번에 처리해도 잔액 규칙을 어길 수 있습니다. 이체를 설계할 때는 두 변경의 처리 단위와 잔액 규칙, 다른 거래에 보이는 상태, 장애 후 복구를 각각 점검합니다.",
  "recall": {
    "question": "잔액이 음수가 될 수 없는 계좌 사이에서 1만 원을 이체합니다. 네 속성을 목차로 삼아 각각 무엇을 보장해야 하는지 설명해 보세요.",
    "answer": "원자성 — 출금과 입금을 함께 확정하거나 취소합니다. 일관성 — 이체 후에도 잔액은 0원 이상입니다. 격리성 — 다른 거래에 출금만 된 중간 상태가 보이지 않습니다. 지속성 — 커밋한 이체 결과는 장애 후에도 남습니다."
  }
}
---

같은 데이터베이스에서 A 계좌의 1만 원을 B 계좌로 옮깁니다. 이 예에서는 두 계좌 모두 잔액이 0원 이상이어야 합니다.

원자성(Atomicity)은 두 변경을 한 단위로 처리합니다. 입금에 실패해 이체를 롤백하면 출금도 취소됩니다.

일관성(Consistency)은 이체 전후에 무결성 규칙이 지켜지는 성질입니다. A의 잔액이 5천 원이라면 1만 원을 출금하는 순간 이 규칙을 어깁니다. PostgreSQL에서는 잔액 열에 NOT NULL과 CHECK (잔액 >= 0)을 지정해 이런 이체를 막을 수 있습니다.

격리성(Isolation)은 동시에 진행되는 거래가 서로에게 미치는 영향을 제어합니다. PostgreSQL에서 다른 거래가 두 잔액을 한 번에 조회해도 출금만 끝난 미확정 상태는 보이지 않습니다.

지속성(Durability)은 커밋한 이체 결과가 서버 장애 후에도 남는 성질입니다. PostgreSQL의 기본 동기 커밋은 복구에 필요한 기록을 영구 저장한 뒤 성공을 알립니다. 비동기 커밋을 선택하면 성공 응답 직후의 장애로 최근 이체가 유실될 수 있습니다.
