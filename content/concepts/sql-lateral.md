---
{
  "id": "sql-lateral",
  "name": "행마다 달라지는 LATERAL 조회",
  "aliases": [
    "LATERAL"
  ],
  "tags": [
    "상관 서브쿼리",
    "그룹별 최신 행"
  ],
  "domains": [
    "database"
  ],
  "definition": "LATERAL은 FROM 안의 하위 질의에서 앞서 나온 표의 현재 행을 참조할 수 있게 하는 SQL 구문입니다.",
  "summary": "회원마다 최근 대출 한 건만 보여 주려면 후보를 회원별로 제한한 다음 그 안에서 가장 최근 항목을 골라야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-join"
    },
    {
      "type": "prerequisite",
      "id": "sql-order-limit"
    },
    {
      "type": "related",
      "id": "sql-window-function"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/queries-table-expressions.html",
      "title": "PostgreSQL 18 · Table Expressions",
      "scope": "선행 FROM 항목을 참조하는 하위 질의와 LEFT JOIN LATERAL",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "지점마다 가격이 싼 상품 두 개를 고릅니다. 상품이 없는 지점까지 표시하려면 가격 정렬과 개수 제한을 어디에 둘까요?",
    "answer": "지점 표를 왼쪽에 두고 LEFT JOIN LATERAL 안에서 해당 지점으로 거른 뒤 가격과 고유 상품 번호 순으로 정렬해 두 개까지 고릅니다."
  }
}
---

도서관에 회원 서른 명이 있습니다. 대출 전체를 시간 역순으로 정렬하고 LIMIT 1을 적용하면 가장 최근에 빌린 회원 한 명만 나옵니다.

회원 표에 별칭 m을 주고 오른쪽에 LEFT JOIN LATERAL을 사용합니다. 괄호 안의 대출 조회에 WHERE member_id = m.id를 넣어 현재 회원이 빌린 책으로 후보를 좁힙니다.

그 안에서 ORDER BY borrowed_at DESC, id DESC LIMIT 1로 한 건을 고릅니다. 대출 시각은 필수이고 같은 시각이면 더 큰 대출 번호를 우선합니다. 마지막에 ON true로 선택한 결과를 붙입니다.

왼쪽 외부 조인이므로 한 번도 빌리지 않은 회원도 남습니다. 이때 대출 정보만 NULL입니다. 한 행을 뽑는 범위와 보존할 명단을 따로 정한 셈입니다.
