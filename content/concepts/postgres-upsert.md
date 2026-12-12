---
{
  "id": "postgres-upsert",
  "name": "PostgreSQL의 UPSERT",
  "aliases": [
    "INSERT ON CONFLICT",
    "업서트",
    "ON CONFLICT DO UPDATE"
  ],
  "tags": [
    "충돌 처리",
    "EXCLUDED",
    "DO NOTHING",
    "정보처리기사 학습"
  ],
  "domains": [
    "database"
  ],
  "definition": "PostgreSQL의 UPSERT는 새 행을 넣으려다 지정한 고유 키가 충돌하면 기존 행을 갱신하도록 한 문장에 담는 방식입니다.",
  "summary": "학습 진도가 없으면 만들고 이미 있으면 같은 행의 값을 바꿀 수 있습니다. 기존 값을 새 값으로 바꿀지, 기존 값에 새 값을 더할지에 따라 같은 요청을 두 번 받았을 때 결과가 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "unique-constraint"
    },
    {
      "type": "prerequisite",
      "id": "sql-changes"
    },
    {
      "type": "related",
      "id": "http-idempotency"
    },
    {
      "type": "related",
      "id": "transaction"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · INSERT",
      "url": "https://www.postgresql.org/docs/18/sql-insert.html",
      "checked": "2026-12-12",
      "scope": "ON CONFLICT 절의 충돌 대상, DO NOTHING과 DO UPDATE, 기존 행과 excluded 참조, 별도 오류가 없을 때 조건 없는 삽입 또는 갱신의 원자성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 예시, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "재고 수량이 8인 상품에 값 3을 담은 요청이 같은 상품 키로 두 번 도착했습니다. 다른 변경이 없을 때 수량을 요청값으로 덮어쓰기, 요청값만큼 늘리기, 충돌 시 무시하기의 최종 수량은 각각 얼마일까요?",
    "answer": "덮어쓰면 3, 두 번 더하면 8＋3＋3으로 14, 충돌을 무시하면 8입니다. 원자적인 갱신도 재전송된 두 요청을 자동으로 한 번으로 합치지는 않습니다."
  }
}
---

독서 앱은 회원과 책의 조합에 고유 제약을 둡니다. 같은 책의 현재 쪽수를 저장하려고 회원 7번과 책 10번, 쪽수 42를 보냈습니다. 해당 조합의 행이 없다면 세 값을 넣어 새 행을 만듭니다.

이미 30쪽으로 기록한 행이 있으면 어떻게 할까요? PostgreSQL의 INSERT에 ON CONFLICT (member_id, book_id) DO UPDATE SET page = EXCLUDED.page를 붙입니다. EXCLUDED.page는 이번에 넣으려던 42입니다. 기존 행의 쪽수는 42가 됩니다.

이처럼 조건 없이 갱신하도록 쓰면 별도 오류가 없는 한 삽입과 갱신 중 하나가 원자적으로 처리됩니다. 반대로 충돌 시 기존 30쪽을 유지하려면 DO NOTHING을 쓸 수 있습니다.

다른 변경이 없는 상태에서 같은 42쪽 요청을 다시 받더라도 덮어쓴 쪽수는 여전히 42입니다. 읽은 쪽수를 누적하는 기능이라면 매번 더해지므로 재전송 여부를 따로 구별해야 합니다.
