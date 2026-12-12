---
{
  "id": "sql-returning",
  "name": "변경한 행을 받는 RETURNING",
  "aliases": [
    "RETURNING"
  ],
  "tags": [
    "수정 결과",
    "생성 키"
  ],
  "domains": [
    "database"
  ],
  "definition": "RETURNING은 행을 추가하거나 바꾸거나 지운 SQL 문장에서 그 작업이 처리한 행의 원하는 값을 돌려받는 구문입니다.",
  "summary": "책을 하나 등록한 직후 그 책의 번호가 필요합니다. 전체 표에서 가장 큰 번호를 다시 찾으면 다른 사용자가 만든 번호를 잘못 집을 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-changes"
    },
    {
      "type": "prerequisite",
      "id": "postgres-identity"
    },
    {
      "type": "related",
      "id": "transaction"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/dml-returning.html",
      "title": "PostgreSQL 18 · Returning Data from Modified Rows",
      "scope": "INSERT와 UPDATE 및 DELETE가 돌려주는 행의 기본 값",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "재고가 1 이상인 행만 수량을 1 줄이고 RETURNING stock을 사용합니다. 기존 수량이 1일 때와 0일 때 무엇을 받나요?",
    "answer": "1이면 수정된 수량 0을 담은 한 행입니다. 기존 값이 0이면 조건을 통과하지 못하므로 반환 행이 없습니다."
  }
}
---

도서 표 books에서 id는 자동으로 정합니다. 담당자가 한 권을 저장하고 곧바로 바코드를 만들려고 합니다. 두 담당자가 동시에 작업할 수 있어 마지막 번호를 추정하기는 어렵습니다.

INSERT INTO books(title) VALUES ('별자리') RETURNING id, title로 등록합니다. 호출한 문장이 실제로 넣은 행의 번호와 제목을 받습니다. 여러 권을 한 번에 등록하면 여러 행이 돌아올 수 있습니다.

UPDATE에서는 기본적으로 수정한 뒤의 값을 받습니다. DELETE에서는 지운 행의 제목과 번호를 돌려받을 수 있습니다. 조건에 맞는 행이 없다면 두 경우 모두 결과 행도 없습니다.

반환값을 확인한 다음에도 트랜잭션이 취소될 수 있습니다. 외부에 발급 완료를 알릴 때는 저장 확정까지 확인합니다.
