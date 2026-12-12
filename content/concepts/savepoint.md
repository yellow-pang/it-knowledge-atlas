---
{
  "id": "savepoint",
  "name": "트랜잭션 저장점",
  "aliases": [
    "Savepoint",
    "부분 롤백",
    "ROLLBACK TO"
  ],
  "tags": [
    "부분 취소",
    "오류 복구",
    "COMMIT",
    "정보처리기사 학습"
  ],
  "domains": [
    "database"
  ],
  "definition": "저장점은 진행 중인 트랜잭션에서 나중에 그 뒤의 변경만 취소할 수 있도록 표시해 둔 위치입니다.",
  "summary": "회원 정보를 등록한 뒤 선택 항목인 관심 강좌를 추가하다 실패해도 회원 정보는 남기고 싶을 수 있습니다. 두 작업 사이에 저장점을 두면 뒤쪽 작업을 취소한 다음 앞쪽 작업을 확정할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "transaction"
    },
    {
      "type": "related",
      "id": "unique-constraint"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 3.4 Transactions",
      "url": "https://www.postgresql.org/docs/18/tutorial-transactions.html",
      "checked": "2026-12-12",
      "scope": "SAVEPOINT, ROLLBACK TO, COMMIT의 처리 범위와 SQL 오류 후 트랜잭션 안에서 복구하는 방법"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 예시, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 트랜잭션에서 주소 수정, 저장점 A 설정, 별명 수정, 사진 경로 수정 순서로 실행했습니다. A로 돌아가 커밋하면 어떤 변경이 남나요? A로 돌아간 뒤 전체를 롤백하면 어떻게 되나요?",
    "answer": "A 뒤의 별명과 사진 경로 수정이 함께 취소됩니다. 커밋하면 주소 수정만 남습니다. 전체를 롤백하면 주소 수정도 취소됩니다."
  }
}
---

한 트랜잭션에서 회원 등록과 선택 사항인 관심 강좌 두 건의 등록을 처리합니다. 관심 강좌는 둘 다 저장할 수 있을 때만 남기고, 하나라도 잘못됐으면 회원 정보만 저장하기로 했습니다.

PostgreSQL에서 BEGIN으로 시작해 회원을 넣고 SAVEPOINT interests로 위치를 표시합니다. 그다음 첫 관심 강좌를 넣었습니다. 둘째 강좌는 없는 번호라 외래 키 오류가 났습니다.

이제 ROLLBACK TO interests를 실행합니다. 오류가 난 부분에서 벗어나고 저장점 뒤에 성공했던 첫 관심 강좌 등록도 취소합니다. 회원 등록은 저장점보다 앞에 있으므로 아직 트랜잭션 안에 남습니다.

여기서 COMMIT을 해야 회원 등록이 확정됩니다. 저장점을 만들었다고 그 앞의 변경이 이미 확정되는 것은 아닙니다. 업무상 회원과 강좌가 반드시 함께 등록돼야 한다면 전체를 롤백해야 합니다.
