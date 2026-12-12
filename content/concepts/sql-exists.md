---
{
  "id": "sql-exists",
  "name": "EXISTS와 하위 질의",
  "aliases": [
    "EXISTS",
    "NOT EXISTS",
    "상관 서브쿼리",
    "Correlated Subquery"
  ],
  "tags": [
    "행 존재 여부",
    "SQL 서브쿼리"
  ],
  "domains": [
    "database"
  ],
  "definition": "EXISTS는 괄호 안에 쓴 조회에서 행이 한 개라도 나오면 참이 되는 SQL 조건입니다.",
  "summary": "대출을 한 번이라도 한 회원을 찾을 때는 각 회원에게 해당하는 대출 행이 있는지만 확인하면 됩니다. 대출이 여러 건이어도 원래의 회원 행은 한 번만 남습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-select"
    },
    {
      "type": "related",
      "id": "sql-join"
    },
    {
      "type": "related",
      "id": "sql-null"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 9.24.1 EXISTS",
      "url": "https://www.postgresql.org/docs/18/functions-subquery.html",
      "checked": "2026-12-12",
      "scope": "주 질의의 열 참조, 반환 행 수에 따른 참·거짓과 SELECT 목록"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "회원 표에 7번과 8번이 한 행씩 있고 대출 표에는 7번의 대출 두 건만 있습니다. 회원 번호를 맞춰 EXISTS와 NOT EXISTS로 회원을 걸러 내면 각각 누가 몇 행 나올까요? 내부 조인으로 대출 한 건마다 한 행을 내면 몇 행인가요?",
    "answer": "EXISTS는 7번 한 행, NOT EXISTS는 8번 한 행을 남깁니다. 내부 조인은 7번이 두 대출과 각각 짝을 이루므로 두 행입니다."
  }
}
---

회원 표 member에서 대출 이력이 있는 사람만 뽑습니다. 다른 조회문 안에서 실행할 조회를 하위 질의라고 합니다. 여기서는 대출 표 loan에서 특정 회원의 기록을 찾는 부분입니다.

SELECT m.id FROM member m WHERE EXISTS (SELECT 1 FROM loan l WHERE l.member_id = m.id)로 씁니다. m과 l은 표에 붙인 짧은 이름입니다. 안쪽에서 바깥쪽 회원의 번호 m.id를 참조하므로 상관 하위 질의라고 합니다.

7번 회원이 두 번 빌렸다면 안쪽 조건을 만족하는 행은 두 개입니다. EXISTS가 확인하는 것은 그중 하나라도 있는지입니다. SELECT 1의 1은 개수 제한을 뜻하지 않습니다. 이 질의에서는 SELECT NULL로 바꿔도 행이 있으면 참입니다.

여기서 회원 번호를 비교하는 조건을 빼면 어떤 회원의 대출이든 한 건만 있어도 모든 회원이 선택됩니다. 반대로 회원별 비교를 유지하고 NOT EXISTS로 바꾸면 자기 대출이 한 건도 없는 회원만 남습니다.
