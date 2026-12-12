---
{
  "id": "sql-view",
  "name": "일반 뷰",
  "aliases": [
    "SQL View",
    "CREATE VIEW",
    "데이터베이스 뷰"
  ],
  "tags": [
    "저장된 질의",
    "가상 테이블"
  ],
  "domains": [
    "database"
  ],
  "definition": "일반 뷰는 조회문에 이름을 붙여 저장하고 그 결과를 다른 질의에서 표처럼 읽을 수 있게 하는 데이터베이스 객체입니다.",
  "summary": "아직 반납하지 않은 대출만 보여 주는 조건을 한 곳에 정의해 봅시다. 반납 기록이 반영된 뒤 같은 뷰를 다시 읽으면 그 대출은 목록에서 빠집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-select"
    },
    {
      "type": "related",
      "id": "sql-cte"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · CREATE VIEW",
      "url": "https://www.postgresql.org/docs/18/sql-createview.html",
      "checked": "2026-12-12",
      "scope": "CREATE VIEW의 질의 정의와 참조 시 실행, 일반 뷰의 물리 저장 여부"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "대출 11번과 12번의 반납일이 모두 NULL입니다. 반납일이 NULL인 번호만 보여 주는 일반 뷰를 만들고 11번의 반납일을 확정했습니다. 변경이 보이는 새 조회에서 뷰와 대출 표에 각각 어느 번호가 있나요?",
    "answer": "뷰에는 12번만, 대출 표에는 11번과 12번 모두 있습니다. 일반 뷰는 조회할 때 조건을 적용하므로 반납한 11번이 결과에서 빠지고 원래 행은 남습니다."
  }
}
---

안내 데스크와 내 대출 화면에서 미반납 대출을 자주 조회합니다. 반납일 returned_at이 비어 있으면 아직 책을 돌려주지 않았다는 규칙을 씁니다.

PostgreSQL에서 CREATE VIEW open_loans AS SELECT id FROM loan WHERE returned_at IS NULL이라고 정의합니다. 이후 SELECT id FROM open_loans로 미반납 번호를 읽을 수 있습니다.

처음에 대출 11번과 12번이 모두 보였습니다. 직원이 11번의 반납일을 기록하고 변경을 확정합니다. 이 변경을 볼 수 있는 시점에 뷰를 다시 읽으면 12번만 보입니다. 11번의 대출 행은 표에 남아 있습니다.

읽을 때마다 같은 조건을 재사용할 수 있지만, 결과를 미리 복사해 둔 것은 아닙니다. 전체 대출을 집계하는 복잡한 조회에 뷰 이름을 붙였다고 해서 매번 그 집계 비용을 아낄 수 있다고 단정할 수 없습니다.
