---
{
  "id": "sql-join",
  "name": "테이블 조인",
  "aliases": [
    "JOIN",
    "INNER JOIN",
    "LEFT JOIN",
    "조인",
    "SQL JOIN"
  ],
  "tags": [
    "내부 조인",
    "외부 조인"
  ],
  "domains": [
    "database"
  ],
  "definition": "조인은 두 표에서 조건에 맞는 행을 짝지어 한 결과로 보여 주는 연산입니다.",
  "summary": "회원 명단에 대출 기록을 붙여 봅시다. 한 번도 빌리지 않은 회원은 내부 조인에서 빠집니다. 회원 명단을 왼쪽에 두고 왼쪽 외부 조인을 하면 이 회원도 한 행으로 남습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "foreign-key"
    },
    {
      "type": "prerequisite",
      "id": "sql-null"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 2.6 테이블 조인",
      "url": "https://www.postgresql.org/docs/18/tutorial-join.html",
      "checked": "2026-12-12",
      "scope": "조건에 맞는 행 쌍, 왼쪽 행 보존과 NULL 채움"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "회원은 7번과 8번 두 명뿐입니다. 7번의 대출은 두 건이고 8번의 대출은 없습니다. 회원 표를 왼쪽에 두고 회원 번호가 같은 행끼리 연결하면 INNER JOIN과 LEFT JOIN에서 각각 몇 행이 나오며 8번의 대출 번호는 어떻게 보일까요?",
    "answer": "내부 조인은 7번의 두 행만 보입니다. 왼쪽 외부 조인은 8번도 남겨 세 행이고 8번의 대출 번호는 NULL입니다."
  },
  "comparisonTable": {
    "caption": "회원 번호로 연결한 결과",
    "columns": [
      "결과",
      "INNER JOIN",
      "LEFT JOIN"
    ],
    "rows": [
      [
        "7번",
        "2행",
        "2행"
      ],
      [
        "8번",
        "없음",
        "1행 · 대출 번호 NULL"
      ],
      [
        "전체",
        "2행",
        "3행"
      ]
    ]
  }
}
---

회원은 7번과 8번 두 명입니다. 대출 표에는 7번이 빌린 두 건만 있습니다. 양쪽의 회원 번호가 같은 행을 짝지어 회원 번호와 대출 번호를 봅니다.

INNER JOIN은 맞는 쌍만 반환합니다. 7번은 대출 101 및 102와 한 번씩 짝을 이뤄 두 행으로 나옵니다. 8번은 짝이 없어 빠집니다.

회원 표를 왼쪽에 놓고 LEFT JOIN을 하면 8번도 한 행으로 남습니다. 이 행의 대출 번호는 NULL이 됩니다. 합계는 세 행입니다.

어느 표를 왼쪽에 두는지가 중요합니다. 대출 표를 왼쪽에 두고 회원을 붙이면 대출이 전혀 없는 회원을 위한 행은 생기지 않습니다.
