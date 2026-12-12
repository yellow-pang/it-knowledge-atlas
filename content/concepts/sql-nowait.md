---
{
  "id": "sql-nowait",
  "name": "잠금을 기다리지 않는 NOWAIT",
  "aliases": [
    "FOR UPDATE NOWAIT"
  ],
  "tags": [
    "잠금 충돌",
    "즉시 실패"
  ],
  "domains": [
    "database"
  ],
  "definition": "NOWAIT는 조회 대상 행에 필요한 잠금을 즉시 얻을 수 없으면 기다리는 대신 오류로 알리는 선택지입니다.",
  "summary": "특정 문서 한 건을 수정해야 한다면 다른 문서를 대신 열 수 없습니다. 잠시 후 다시 시도할지 판단하려면 문서가 없는 경우와 잠긴 경우를 구분해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-for-update"
    },
    {
      "type": "related",
      "id": "request-timeout"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/sql-select.html",
      "title": "PostgreSQL 18 · SELECT",
      "scope": "선택한 행에 즉시 잠금을 얻지 못할 때의 오류와 표 잠금의 예외",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "좌석 5번만 요청한 고객에게 NOWAIT 충돌 오류가 났습니다. 매진으로 확정해도 될까요?",
    "answer": "아직 확정할 수 없습니다. 다른 작업이 잠금을 보유했다는 사실만 알 수 있습니다. 그 작업이 취소될 수도 있으므로 정리 후 최신 상태를 확인합니다."
  }
}
---

편집자 두 명이 공지 7번을 발행하려 합니다. 한 편집자의 트랜잭션이 이미 그 행을 수정하고 있고 아직 확정하지 않았습니다. 둘째 편집자는 같은 번호로 SELECT를 요청하며 FOR UPDATE NOWAIT를 붙입니다.

해당 행이 조회 조건에 맞고 잠금끼리 충돌하면 둘째 요청은 행 잠금을 기다리지 않고 오류를 받습니다. 번호가 없어 결과가 비었다는 뜻과 다릅니다.

오류를 받은 쪽은 실패한 트랜잭션을 정리하고 편집 내용은 따로 보존합니다. 잠시 뒤 다시 열 때는 최신 판본이 바뀌었는지도 대조해야 합니다.

이 선택지는 행 잠금을 얻는 단계에 적용됩니다. 필요한 표 잠금이나 네트워크 대기까지 모두 사라지지는 않으므로 전체 응답 시간에 별도 기준이 필요할 수 있습니다.
