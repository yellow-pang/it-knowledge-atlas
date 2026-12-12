---
{
  "id": "sql-cte",
  "name": "공통 테이블 식과 WITH",
  "aliases": [
    "CTE",
    "Common Table Expression",
    "공통 테이블 표현식"
  ],
  "tags": [
    "WITH 절",
    "SQL 중간 결과"
  ],
  "domains": [
    "database"
  ],
  "definition": "공통 테이블 식은 WITH 절에서 보조 질의에 이름을 붙여 한 SQL 문장 안에서 표처럼 참조하는 방법입니다.",
  "summary": "회원별 대출 건수를 먼저 구하고, 그 결과에서 세 건 이상인 회원을 고를 수 있습니다. 중간 결과에 이름을 붙이면 어느 단계에서 한 행이 무엇을 뜻하는지 드러납니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-aggregate"
    },
    {
      "type": "related",
      "id": "sql-select"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 7.8 WITH Queries",
      "url": "https://www.postgresql.org/docs/18/queries-with.html",
      "checked": "2026-12-12",
      "scope": "7.8.1 보조 질의의 수명과 7.8.3 구체화·상위 질의와의 결합 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "대출 표에는 7번의 기록 세 건과 8번의 기록 한 건이 있습니다. WITH에서 회원별 건수를 totals라는 이름으로 만든 뒤 본문에서 두 건 이상인 행만 고릅니다. 각 단계는 몇 행이며 다음 문장에서도 그 이름을 쓸 수 있나요?",
    "answer": "totals에는 (7, 3)과 (8, 1) 두 행이 있고 본문은 7번 한 행만 남깁니다. 이 문장이 끝나면 해당 WITH가 붙인 이름도 사라집니다."
  }
}
---

대출 표 loan에서 회원 번호 member_id가 7인 행 세 개와 8인 행 한 개를 읽습니다. 대출 기록 한 행을 기준으로는 ‘세 번 이상 빌린 회원’을 바로 구별하기 어렵습니다.

먼저 SELECT member_id, COUNT(*) AS n FROM loan GROUP BY member_id를 실행한다고 생각해 봅시다. 이제 한 행이 회원 한 명을 나타내고 n은 그 회원의 대출 건수입니다.

이 조회를 WITH totals AS (SELECT member_id, COUNT(*) AS n FROM loan GROUP BY member_id) SELECT member_id FROM totals WHERE n >= 3으로 묶습니다. 괄호 안의 두 행 가운데 바깥쪽 조건을 통과하는 회원은 7번뿐입니다.

totals라는 이름은 이 문장 안에서만 유효합니다. 중간 결과에 이름을 붙여도 물리적인 표가 반드시 따로 생기지는 않습니다. PostgreSQL은 조건에 따라 보조 질의와 바깥 질의를 합쳐 실행할 수도 있습니다.
