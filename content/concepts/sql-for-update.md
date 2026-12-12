---
{
  "id": "sql-for-update",
  "name": "행을 먼저 잠그는 FOR UPDATE",
  "aliases": [
    "SELECT FOR UPDATE"
  ],
  "tags": [
    "행 잠금",
    "동시 수정"
  ],
  "domains": [
    "database"
  ],
  "definition": "FOR UPDATE는 읽어 온 행을 다른 트랜잭션이 동시에 수정하거나 충돌하는 방식으로 잠그지 못하도록 하는 조회 절입니다.",
  "summary": "같은 재고를 읽고 그 수량에 따라 여러 표를 바꿔야 합니다. 판단하는 동안 다른 주문이 먼저 재고를 줄이지 못하게 하려면 읽기와 갱신을 하나의 트랜잭션에 둡니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "locking"
    },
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
      "url": "https://www.postgresql.org/docs/18/explicit-locking.html",
      "title": "PostgreSQL 18 · Explicit Locking",
      "scope": "FOR UPDATE가 막는 동시 작업과 행 잠금의 해제 시점",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 번에 두 창고의 수량을 바꿉니다. 두 요청이 각기 다른 창고부터 잠그고 상대의 창고를 기다리면 어떤 문제가 생기며 어떻게 줄일까요?",
    "answer": "서로 상대가 끝나기를 기다리는 교착 상태가 생길 수 있습니다. 두 요청 모두 창고 번호가 작은 행부터 같은 순서로 잠그면 이 순서 충돌을 줄입니다."
  }
}
---

마지막 좌석 한 개가 남았습니다. 첫 주문이 BEGIN 후 그 좌석의 행을 SELECT로 읽을 때 FOR UPDATE를 붙입니다. 이어 예약을 만들고 상태를 바꾼 뒤 COMMIT합니다.

둘째 주문도 같은 행에 FOR UPDATE를 요청하면 기본 동작에서는 기다립니다. PostgreSQL의 Read Committed에서 첫 주문이 확정된 뒤에는 바뀐 행을 기준으로 조건을 다시 확인합니다. 빈 좌석만 고르는 조건이라면 이제 그 행은 빠집니다.

일반 SELECT로 목록을 보는 사람까지 이 행 잠금으로 대기하는 것은 아닙니다. 보이는 버전과 수정 권한을 따로 생각합니다.

조회만 별도 트랜잭션에서 끝내면 다음 수정 전에 잠금이 풀립니다. 반대로 결제 입력을 기다리며 잠금을 오래 잡으면 다른 주문의 대기도 길어집니다.
