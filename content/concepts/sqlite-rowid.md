---
{
  "id": "sqlite-rowid",
  "name": "SQLite의 행 식별자 ROWID",
  "aliases": [
    "SQLite ROWID",
    "INTEGER PRIMARY KEY"
  ],
  "tags": [
    "SQLite",
    "기본 키"
  ],
  "domains": [
    "database"
  ],
  "definition": "ROWID는 SQLite의 일반적인 행 식별자 테이블에서 행을 구별하는 부호 있는 64비트 정수입니다.",
  "summary": "기본 키의 선언 방식에 따라 사용자가 붙인 번호가 내부 식별자와 같은 값이 되기도 하고 별개의 열로 남기도 합니다. 자동 번호가 무엇을 보장하는지 구분합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "primary-key"
    },
    {
      "type": "related",
      "id": "sqlite-type-affinity"
    },
    {
      "type": "related",
      "id": "postgres-identity"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://sqlite.org/autoinc.html",
      "title": "SQLite · autoinc",
      "scope": "일반 테이블의 ROWID 및 INTEGER PRIMARY KEY 별칭과 기본 자동 할당",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "번호가 1, 2, 3인 표에서 3번 메모를 지우고 번호를 생략해 새 메모를 넣었습니다. 다음 값이 반드시 4인가요?",
    "answer": "기본 ROWID 할당에서는 현재 최댓값이 2가 되어 3을 다시 쓸 수 있습니다. 과거에 쓴 번호까지 기억해야 한다면 별도 할당 규칙을 검토합니다."
  }
}
---

로컬 메모 표의 id를 INTEGER PRIMARY KEY로 선언했습니다. 일반 ROWID 테이블에서 이 형태의 id는 내부 ROWID를 가리키는 다른 이름입니다. id에 7을 넣으면 같은 행의 rowid를 읽어도 7입니다.

새 메모를 넣을 때 id를 생략하면 SQLite가 값을 고릅니다. 보통 현재 가장 큰 번호보다 하나 큰 번호를 씁니다. 비어 있는 표의 첫 번호는 기본적으로 1입니다.

타입 이름을 INT PRIMARY KEY로 줄여 쓰면 같은 별칭 규칙이 적용되지 않습니다. 데이터 이전 도중 두 열의 값이 늘 같다고 가정하면 연결 관계를 잘못 만들 수 있습니다.

기본 할당에서는 가장 큰 번호를 삭제하면 이후 다시 쓰일 수 있습니다. 밖에 남긴 기록이 영원히 한 메모만 가리켜야 한다면 번호 재사용 정책도 확인해야 합니다.
