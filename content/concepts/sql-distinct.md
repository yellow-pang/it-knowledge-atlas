---
{
  "id": "sql-distinct",
  "name": "SQL DISTINCT와 결과 행의 중복",
  "aliases": [
    "SELECT DISTINCT",
    "중복 제거",
    "디스팅트"
  ],
  "tags": [
    "결과 집합",
    "열 조합",
    "고유 값"
  ],
  "domains": [
    "database"
  ],
  "definition": "SQL의 DISTINCT는 조회 결과에서 선택한 열의 값이 모두 같은 행을 하나씩만 남기는 기능입니다.",
  "summary": "한 사람이 같은 책을 여러 번 빌려도 회원과 책의 짝은 하나입니다. 대출 번호까지 목록에 넣으면 번호가 다른 대출은 각각 남습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-select"
    },
    {
      "type": "related",
      "id": "sql-union"
    },
    {
      "type": "related",
      "id": "primary-key"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 7.3.3 DISTINCT",
      "url": "https://www.postgresql.org/docs/18/queries-select-lists.html",
      "checked": "2026-12-12",
      "scope": "출력 열을 정한 뒤 같은 결과 행을 하나로 합치는 규칙과 NULL의 처리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "행이 세 개인 표에 회원과 강좌의 짝이 (1, A), (1, A), (1, B)로 들어 있습니다. 세 행의 신청 번호는 각각 다릅니다. DISTINCT를 붙여 회원만, 회원과 강좌를 함께, 세 열을 전부 조회하면 몇 행씩 나올까요?",
    "answer": "회원만 보면 1행, 회원과 강좌를 보면 2행입니다. 신청 번호까지 넣으면 같은 짝도 구별되어 3행이 나옵니다."
  }
}
---

중앙도서관에서 7번 회원이 ‘바다’를 두 번, ‘나무’를 한 번 빌렸습니다. 8번 회원도 ‘바다’를 한 번 빌렸습니다. 대출 한 건마다 번호가 하나씩 있어 원본에는 네 행이 있습니다.

올해 대출한 회원에게 한 번씩만 알림을 보내려고 합니다. 네 건이 모두 올해 기록이라면 SELECT DISTINCT member_id FROM loans의 결과는 7번과 8번, 두 행입니다. 원본 대출 기록은 네 건 그대로입니다.

이번에는 누가 어떤 책을 빌려 봤는지 조사합니다. SELECT DISTINCT member_id, book_id FROM loans는 두 열을 한 쌍으로 비교합니다. 7번과 ‘바다’만 겹쳐 결과는 세 행입니다.

대출 번호를 더하면 네 행이 모두 다릅니다. 번호를 붙여도 회원 한 명이 한 번만 나올 것으로 기대했다면, 그 회원의 여러 대출 가운데 어느 건을 보여 줄지도 정해야 합니다.
