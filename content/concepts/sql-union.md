---
{
  "id": "sql-union",
  "name": "UNION과 UNION ALL",
  "aliases": [
    "SQL UNION",
    "UNION ALL",
    "합집합 연산"
  ],
  "tags": [
    "중복 제거",
    "집합 연산"
  ],
  "domains": [
    "database"
  ],
  "definition": "UNION은 두 조회가 내놓은 행을 모아 중복 행을 제거하고, UNION ALL은 같은 행도 나온 횟수만큼 남기는 SQL 연산입니다.",
  "summary": "방문자 명단에는 같은 회원 번호를 한 번만 남길 수 있습니다. 방문 횟수를 세려면 같은 번호로 여러 번 방문한 기록도 보존해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-select"
    },
    {
      "type": "related",
      "id": "set"
    },
    {
      "type": "related",
      "id": "sql-join"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 7.4 Combining Queries",
      "url": "https://www.postgresql.org/docs/18/queries-union.html",
      "checked": "2026-12-12",
      "scope": "UNION의 중복 제거와 반환 순서, 결합 가능한 열 수와 데이터 형식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "첫 목록의 회원 번호는 7, 7, 8이고 둘째 목록은 7, 9입니다. 번호만 UNION과 UNION ALL로 합치면 각각 몇 행일까요? 각 행에 목록 이름까지 넣은 뒤 UNION하면 몇 행일까요?",
    "answer": "번호만 쓰면 UNION은 7, 8, 9 세 행이고 UNION ALL은 다섯 행입니다. 목록 이름도 넣으면 첫 목록의 7 두 건만 중복이므로 네 행입니다."
  },
  "comparisonTable": {
    "caption": "번호만 조회한 방문 기록의 행 수",
    "columns": [
      "연산",
      "7번 회원",
      "전체"
    ],
    "rows": [
      [
        "UNION",
        "1행",
        "3행"
      ],
      [
        "UNION ALL",
        "3행",
        "5행"
      ]
    ]
  }
}
---

오전 방문 표에서 번호 7, 7, 8을 얻고 오후 방문 표에서 7, 9를 얻었습니다. 두 표 모두 한 행이 한 번의 방문을 뜻합니다.

각각의 조회에서 회원 번호 한 열만 고릅니다. 두 SELECT 사이에 UNION을 쓰면 번호는 7, 8, 9 세 종류가 남습니다. 첫 표 안에서 반복된 7도 하나로 합쳐집니다. UNION ALL을 쓰면 오전 세 건에 오후 두 건을 더해 다섯 행입니다.

이번에는 ‘오전’ 또는 ‘오후’라는 열을 번호 옆에 덧붙입니다. (7, 오전)과 (7, 오후)는 행 전체가 다르므로 UNION을 써도 두 행이 남습니다. 번호만 같다고 방문자가 한 줄씩 나오는 것은 아닙니다.

결합할 두 조회는 같은 개수의 열을 내고 같은 위치의 열끼리 형식이 호환돼야 합니다. 반환 순서도 정하려면 합친 결과에 ORDER BY로 정렬 기준을 지정합니다.
