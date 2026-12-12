---
{
  "id": "transaction",
  "name": "트랜잭션",
  "tags": ["계좌 이체"],
  "domains": [
    "database"
  ],
  "definition": "트랜잭션은 하나 이상의 데이터베이스 작업을 묶어 함께 확정하거나 취소하는 단위입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-changes"
    },
    {
      "type": "related",
      "id": "acid"
    },
    {
      "type": "related",
      "id": "isolation-level"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 3.4 트랜잭션",
      "url": "https://www.postgresql.org/docs/18/tutorial-transactions.html",
      "checked": "2026-12-12",
      "scope": "계좌 이체의 원자성, 중간 상태의 가시성, 커밋과 롤백"
    },
    {
      "title": "AWS Prescriptive Guidance · Transactional outbox",
      "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html",
      "checked": "2026-12-12",
      "scope": "데이터베이스 변경과 외부 통지를 따로 처리할 때의 실패 사례"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 초안 작성, 본문과 회상 과제 수정, 공식 문서 대조를 수행함. 독립 검토 전.",
  "summary": "이체할 때 출금부터 확정하면 입금에 실패해도 돈이 빠져나간 기록이 남습니다. 두 변경이 모두 성공한 뒤 한 번에 커밋하면 이를 막을 수 있습니다.",
  "recall": {
    "question": "같은 데이터베이스에서 계좌 이체를 처리할 때 어떤 작업을 묶을까요? 성공한 경우와 입금에 실패한 경우를 나눠 설명해 보세요.",
    "answer": "작업 단위는 출금과 입금입니다. 둘 다 성공하면 커밋해 확정합니다. 출금 후 입금에 실패하면 전체를 롤백해 출금도 취소합니다."
  }
}
---

A 계좌에서 1만 원을 빼고 B 계좌에 1만 원을 더합니다. 이체 한 건이 완성되려면 두 변경이 모두 필요하므로 출금과 입금을 한 트랜잭션으로 묶습니다.

PostgreSQL에서 BEGIN으로 트랜잭션을 시작합니다. 두 계좌의 잔액을 모두 변경했다면 COMMIT으로 확정합니다. 출금 후 입금에 실패했다면 ROLLBACK으로 이체 전체를 취소합니다. A의 잔액도 이체 전으로 돌아갑니다.

PostgreSQL은 별도로 묶지 않은 SQL 문도 각각 트랜잭션으로 처리합니다. 출금과 입금을 별도 트랜잭션으로 실행하면 입금을 롤백해도 이미 커밋한 출금은 남습니다.

이체 완료 알림을 외부 서비스로 보내는 경우도 생각해 보세요. 데이터베이스를 롤백해도 이미 보낸 알림은 회수되지 않습니다. 이체가 확정된 뒤 알림을 보내고 전송 실패에 따로 대비해야 합니다.
