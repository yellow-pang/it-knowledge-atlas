---
{
  "id": "sql-changes",
  "name": "SQL 행 추가·수정·삭제",
  "aliases": [
    "INSERT",
    "UPDATE",
    "DELETE",
    "DML"
  ],
  "tags": [
    "데이터 변경",
    "SET"
  ],
  "domains": [
    "database"
  ],
  "definition": "INSERT는 새 행을 추가하고 UPDATE는 기존 행의 값을 바꾸며 DELETE는 행을 제거합니다.",
  "summary": "새 책이 들어온 경우와 가격표를 잘못 붙인 경우는 다릅니다. 가격 정정을 새 책으로 기록하면 장서 수가 늘거나 도서 번호가 중복됩니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-select"
    },
    {
      "type": "prerequisite",
      "id": "primary-key"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 2.4 행 추가",
      "url": "https://www.postgresql.org/docs/18/tutorial-populate.html",
      "checked": "2026-12-12",
      "scope": "INSERT와 열별 값 지정"
    },
    {
      "title": "PostgreSQL 18 · 2.8 갱신",
      "url": "https://www.postgresql.org/docs/18/tutorial-update.html",
      "checked": "2026-12-12",
      "scope": "UPDATE의 SET과 WHERE"
    },
    {
      "title": "PostgreSQL 18 · 2.9 삭제",
      "url": "https://www.postgresql.org/docs/18/tutorial-delete.html",
      "checked": "2026-12-12",
      "scope": "조건부 삭제와 조건 없는 DELETE의 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "제목이 같은 두 권 중 11번의 가격만 잘못됐습니다. 명령, 대상 조건, 변경 뒤 두 권의 행 수를 설명해 보세요.",
    "answer": "UPDATE로 가격을 고치며 WHERE id = 11로 기본 키 한 건을 고릅니다. 행을 추가하거나 삭제하지 않아 두 행 그대로입니다."
  }
}
---

도서 번호를 기본 키로 쓰는 책 표에 ‘달’ 한 권이 들어왔습니다. INSERT로 11번, 제목 ‘달’, 가격 8천 원을 담은 행을 추가합니다. 같은 제목의 12번은 이미 있습니다.

11번 가격만 9천 원으로 고칩니다. UPDATE books SET price = 9000 WHERE id = 11에서 SET은 바꿀 내용이고 WHERE는 대상입니다. 책의 수는 그대로입니다.

제목이 ‘달’인 행을 조건으로 삼았다면 두 권의 가격이 모두 바뀔 수 있습니다. 같은 조건으로 먼저 SELECT를 해 보면 지금 어떤 행이 해당하는지 알 수 있습니다.

연습용 표에서 11번 행을 없애는 동작은 DELETE입니다. 조건이 없으면 표의 모든 행이 대상입니다. 실제 대출 기록을 보존해야 하는 경우에는 행을 지우는 대신 보관 상태를 바꾸는 설계도 생각해 볼 수 있습니다.
