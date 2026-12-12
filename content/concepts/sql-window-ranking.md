---
{
  "id": "sql-window-ranking",
  "name": "행 번호와 동점 순위",
  "aliases": [
    "ROW_NUMBER",
    "DENSE_RANK",
    "RANK"
  ],
  "tags": [
    "순위 함수",
    "동점"
  ],
  "domains": [
    "database"
  ],
  "definition": "SQL 순위 함수는 지정한 정렬 순서에 따라 각 행에 위치 번호나 동점을 반영한 순위를 부여합니다.",
  "summary": "장학생 세 명을 선발하는 일과 상위 세 가지 점수에 해당하는 사람을 초대하는 일은 결과가 다를 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-window-function"
    },
    {
      "type": "related",
      "id": "sql-order-limit"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/functions-window.html",
      "title": "PostgreSQL 18 · Window Functions",
      "scope": "row_number와 rank 및 dense_rank의 동점 처리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "판매량이 8, 8, 5, 2인 상품에서 RANK와 DENSE_RANK가 2 이하인 상품은 각각 몇 개일까요?",
    "answer": "RANK는 1, 1, 3, 4라 두 개입니다. DENSE_RANK는 1, 1, 2, 3이라 세 개입니다."
  },
  "comparisonTable": {
    "caption": "점수만으로 정한 두 순위",
    "columns": [
      "점수",
      "RANK",
      "DENSE_RANK"
    ],
    "rows": [
      [
        "95",
        "1",
        "1"
      ],
      [
        "90",
        "2",
        "2"
      ],
      [
        "90",
        "2",
        "2"
      ],
      [
        "80",
        "4",
        "3"
      ]
    ]
  }
}
---

학생 네 명의 점수가 내림차순으로 95, 90, 90, 80점입니다. 점수만 정렬 기준에 넣으면 90점 두 행은 정렬 기준값이 모두 같습니다.

ROW_NUMBER는 1부터 4까지 서로 다른 번호를 붙입니다. 두 사람 중 누구를 먼저 놓을지 정하려면 이 함수의 정렬 기준에 고유한 학생 번호를 추가합니다.

RANK는 공동 2등이 두 명이므로 마지막 사람을 4등으로 둡니다. DENSE_RANK는 서로 다른 점수 세 가지를 세므로 마지막 사람은 3등입니다.

공동 순위를 계산하는 함수에 학생 번호까지 넣으면 90점 두 행도 더는 동점이 아닙니다. 출력 순서를 일정하게 만들기 위한 정렬은 바깥 조회에서 따로 지정할 수 있습니다.
