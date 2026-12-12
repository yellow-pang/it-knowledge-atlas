---
{
  "id": "sql-skip-locked",
  "name": "잠긴 작업을 건너뛰는 SKIP LOCKED",
  "aliases": [
    "SKIP LOCKED"
  ],
  "tags": [
    "작업 대기열",
    "병렬 처리"
  ],
  "domains": [
    "database"
  ],
  "definition": "SKIP LOCKED는 필요한 행 잠금을 바로 얻지 못하는 행을 건너뛰고 다른 후보를 계속 찾는 조회 옵션입니다.",
  "summary": "여러 작업자가 서로 다른 인쇄 요청을 가져갈 때 먼저 온 요청이 잠겼다고 모두 기다릴 필요는 없습니다. 반면 전체 건수를 확인할 때는 누락이 문제가 됩니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-for-update"
    },
    {
      "type": "compare",
      "id": "sql-nowait"
    },
    {
      "type": "related",
      "id": "message-queue"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/sql-select.html",
      "title": "PostgreSQL 18 · SELECT",
      "scope": "행 수준에서 잠긴 자료를 제외해 읽는 동작과 대기열 사용 범위",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "창고 전체 미발송 주문 수를 보고하는 담당자가 작업 배정과 같은 SKIP LOCKED 조회로 남은 수량을 셉니다. 어떤 문제가 있나요?",
    "answer": "다른 작업자가 잠근 주문이 빠져 적게 셀 수 있습니다. 배정용 조회와 집계용 조회를 분리하고 집계 기준 시점과 상태를 정합니다."
  },
  "comparisonTable": {
    "caption": "다른 트랜잭션이 첫 후보 행을 잠근 경우",
    "columns": [
      "옵션",
      "첫 행에서의 동작"
    ],
    "rows": [
      [
        "기본 FOR UPDATE",
        "대기"
      ],
      [
        "NOWAIT",
        "잠금 오류"
      ],
      [
        "SKIP LOCKED",
        "다른 후보 탐색"
      ]
    ]
  }
}
---

순서대로 1번, 2번, 3번 인쇄 요청이 대기 중입니다. 첫 작업자는 1번 행을 잠갔지만 아직 상태 변경을 확정하지 않았습니다.

다음 작업자는 대기 중인 행을 번호순으로 찾으며 LIMIT 1 FOR UPDATE SKIP LOCKED를 사용합니다. 1번에서 잠금을 얻지 못하면 2번을 고를 수 있습니다. 2번을 처리 중으로 바꾸고 같은 트랜잭션에서 확정해야 다른 작업자도 그 상태를 보게 됩니다.

한동안 1번만 계속 잠기면 뒤에 온 일이 먼저 끝날 수 있습니다. 접수 순서를 엄격히 지켜야 하는 작업에는 이 방식이 맞지 않을 수 있습니다.

아무것도 나오지 않아도 대기열이 비었다고 단정할 수 없습니다. 잠긴 작업만 남아 있을 가능성까지 따져야 합니다.
