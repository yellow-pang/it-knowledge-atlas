---
{
  "id": "unique-constraint",
  "name": "고유 제약과 NULL",
  "aliases": [
    "UNIQUE 제약",
    "고유성 제약",
    "Unique constraint",
    "NULLS NOT DISTINCT"
  ],
  "tags": [
    "복합 고유 제약",
    "중복 신청",
    "NOT NULL",
    "정보처리기사 학습",
    "SQLD 학습"
  ],
  "domains": [
    "database"
  ],
  "definition": "고유 제약은 한 열이나 여러 열을 묶은 값이 서로 다른 행에서 중복되지 않도록 검사하는 규칙입니다.",
  "summary": "신청 번호가 달라도 같은 사람이 같은 강좌에 중복 신청할 수 있습니다. PostgreSQL에서 두 번호의 조합에 UNIQUE를 두고 둘 다 필수로 지정하면 빠진 값으로 규칙을 피해 가는 일도 막을 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "junction-table"
    },
    {
      "type": "prerequisite",
      "id": "sql-null"
    },
    {
      "type": "related",
      "id": "candidate-key"
    },
    {
      "type": "compare",
      "id": "primary-key"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 5.5 Constraints",
      "url": "https://www.postgresql.org/docs/18/ddl-constraints.html",
      "checked": "2026-12-12",
      "scope": "5.5.2~4에서 NOT NULL, 복합 UNIQUE, NULLS NOT DISTINCT, 기본 키와 고유 제약의 차이"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 예시, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "PostgreSQL에서 (지점, 사물함 번호)에 기본 방식의 UNIQUE만 있습니다. (동부, 3)과 (동부, NULL)이 있을 때 (서부, 3), (동부, 3), (동부, NULL) 중 무엇을 더 넣을 수 있을까요? 번호 미정인 행도 지점당 하나만 두려면 어떻게 할까요?",
    "answer": "(서부, 3)과 (동부, NULL)을 추가할 수 있습니다. 같은 지점의 3번은 중복입니다. 지점은 필수로 두고 UNIQUE NULLS NOT DISTINCT를 적용하면 같은 지점의 NULL끼리도 중복으로 봅니다."
  },
  "comparisonTable": {
    "caption": "기존 행이 (7, 10)과 (7, NULL)일 때 각 후보를 따로 삽입한 결과",
    "columns": [
      "추가할 행",
      "기본 UNIQUE",
      "NULL끼리 같게 처리"
    ],
    "rows": [
      [
        "(7, 20)",
        "허용",
        "허용"
      ],
      [
        "(7, 10)",
        "거절",
        "거절"
      ],
      [
        "(7, NULL)",
        "허용",
        "거절"
      ]
    ]
  }
}
---

신청마다 새 신청 번호를 발급합니다. 101번과 102번의 신청 번호는 다르지만 둘 다 회원 7번이 강좌 10번을 신청한 내역일 수 있습니다. 한 개설 강좌에 한 번만 신청하도록 하려면 어느 값을 검사해야 할까요?

신청 번호를 기본 키로 유지한 채 회원 번호와 강좌 번호의 조합에 고유 제약을 둡니다. 이미 (7, 10)이 있을 때 (7, 20)과 (8, 10)은 각각 한쪽이 달라 허용됩니다. 두 열에 따로 고유 제약을 두면 이 두 신청까지 막힙니다.

열을 비울 수 있다면 주의할 점이 있습니다. PostgreSQL 18의 기본 고유 제약은 NULL끼리 같다고 보지 않습니다. 따라서 (7, NULL)을 여러 행에 넣을 수 있습니다.

강좌가 반드시 필요하다면 강좌 번호에 NOT NULL을 둡니다. 미정 상태를 허용하되 회원별로 한 건만 두려면 회원 번호를 필수로 하고 두 열의 고유 제약에 NULLS NOT DISTINCT를 지정합니다.
