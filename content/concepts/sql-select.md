---
{
  "id": "sql-select",
  "name": "SQL 조회와 조건",
  "aliases": [
    "SELECT",
    "WHERE",
    "SQL 조회"
  ],
  "tags": [
    "FROM",
    "필터",
    "조건식"
  ],
  "domains": [
    "database"
  ],
  "definition": "SELECT는 데이터베이스에 어떤 데이터를 결과로 돌려줄지 요청하는 SQL 문입니다.",
  "summary": "‘가격이 1만 원 미만인 책의 제목’에서 가격은 행을 고르는 기준이고 제목은 보여 줄 값입니다. 조건에 쓴 열을 결과에 꼭 넣을 필요는 없습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-table"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 2.5 테이블 조회",
      "url": "https://www.postgresql.org/docs/18/tutorial-select.html",
      "checked": "2026-12-12",
      "scope": "SELECT 목록, FROM, WHERE에서 참인 행의 선택"
    },
    {
      "title": "PostgreSQL 18 · 9.2 비교 연산",
      "url": "https://www.postgresql.org/docs/18/functions-comparison.html",
      "checked": "2026-12-12",
      "scope": "미만과 이하 비교 연산자"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "8천 원과 1만 원인 책이 한 권씩 있습니다. 1만 원 이하인 책의 제목만 보려면 어느 열로 걸러서 무엇을 몇 행 돌려받을까요?",
    "answer": "WHERE price <= 10000으로 가격을 확인하고 SELECT title로 제목만 고릅니다. 두 책 모두 조건이 참이므로 한 열에 두 행이 나옵니다."
  }
}
---

SQL은 관계형 데이터베이스에 데이터를 요청하거나 바꿀 때 쓰는 언어입니다. 책 테이블 books에 제목 title과 가격 price가 있다고 합시다. ‘달’은 8천 원, ‘별’은 1만 원입니다.

SELECT title FROM books WHERE price < 10000 이라는 문장을 읽어 봅니다. FROM은 어느 표를 볼지, WHERE는 어느 행을 남길지, SELECT 뒤의 목록은 어떤 값을 보여 줄지 정합니다.

8천 원은 조건을 만족하고 1만 원은 경계에 걸려 빠집니다. 결과는 제목 한 칸인 ‘달’입니다. 1만 원도 포함하려면 조건을 price <= 10000으로 바꿉니다.

가격까지 확인하려면 SELECT 뒤를 title, price로 바꿉니다. 이때 결과의 열이 늘고, 같은 조건을 적용했으므로 남는 책은 그대로입니다.
