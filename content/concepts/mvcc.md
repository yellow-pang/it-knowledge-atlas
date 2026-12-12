---
{
  "id": "mvcc",
  "name": "MVCC",
  "aliases": ["다중 버전 동시성 제어"],
  "domains": [
    "database"
  ],
  "definition": "MVCC(다중 버전 동시성 제어)는 같은 데이터의 여러 버전을 두고 각 조회에 보이는 버전을 정하는 방식입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "transaction"
    },
    {
      "type": "related",
      "id": "isolation-level"
    },
    {
      "type": "related",
      "id": "locking"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 13.1 동시성 제어 개요",
      "url": "https://www.postgresql.org/docs/18/mvcc-intro.html",
      "checked": "2026-12-12",
      "scope": "여러 데이터 버전과 스냅샷, 일반 조회와 쓰기의 동시 실행"
    },
    {
      "title": "PostgreSQL 18 · 13.2 트랜잭션 격리",
      "url": "https://www.postgresql.org/docs/18/transaction-iso.html",
      "checked": "2026-12-12",
      "scope": "기본 격리 수준에서 일반 SELECT의 조회 시점과 같은 행을 수정할 때의 대기"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 초안 작성, 본문과 회상 과제 수정, 공식 문서 대조를 수행함. 독립 검토 전.",
  "summary": "주문 상태를 바꾸는 동안에도 다른 사용자는 변경 전 상태를 조회할 수 있습니다. 어떤 버전이 보이는지는 조회에 적용되는 스냅샷이 결정합니다.",
  "recall": {
    "question": "PostgreSQL의 기본 격리 수준에서 주문을 조회하는 도중 다른 거래가 ‘접수’를 ‘발송’으로 바꾸고 커밋합니다. 진행 중인 일반 조회는 무엇을 읽고, 그 이유는 무엇인가요?",
    "answer": "조회 시작 시점의 스냅샷에는 ‘접수’ 버전이 보입니다. ‘발송’은 조회가 시작된 뒤에 커밋됐으므로 이번 결과에는 반영되지 않습니다."
  }
}
---

PostgreSQL의 MVCC에서는 각 조회가 볼 수 있는 데이터의 범위를 스냅샷으로 정합니다. 스냅샷을 정하는 시점은 격리 수준에 따라 다릅니다.

기본 격리 수준에서 사용자가 일반 SELECT로 주문 목록을 조회하기 시작합니다. 이때 주문 상태는 ‘접수’입니다. 조회 도중 다른 거래가 상태를 ‘발송’으로 바꾸고 커밋합니다.

이번 조회는 시작할 때 얻은 스냅샷에서 보이는 ‘접수’ 버전을 읽습니다. 커밋 후 새로 조회하면 새 스냅샷에서 ‘발송’ 버전이 보입니다.

일반 조회와 수정은 이처럼 서로의 완료를 기다리지 않고 진행할 수 있습니다. 두 거래가 같은 주문 행을 수정하려 하면 행 잠금이 충돌해 한쪽이 기다릴 수 있습니다.
