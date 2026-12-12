---
{
  "id": "sql-nullif",
  "name": "NULLIF와 계산 불가능한 비율",
  "aliases": [
    "NULLIF"
  ],
  "tags": [
    "분모",
    "비율"
  ],
  "domains": [
    "database"
  ],
  "definition": "NULLIF는 두 값이 같을 때 NULL을, 그렇지 않을 때 첫 값을 돌려주는 SQL 표현식입니다.",
  "summary": "응시자가 없는 시험과 전원 불합격한 시험의 합격률을 구별합니다. 분모가 0인 경우를 따로 표시하면 계산이 가능한 0%와 섞이지 않습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-null"
    },
    {
      "type": "related",
      "id": "sql-coalesce"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/functions-conditional.html",
      "title": "PostgreSQL 18 · Conditional Expressions",
      "scope": "두 인수가 같으면 NULL을 반환하고 다르면 첫 번째 값을 반환하는 규칙",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "설문 응답의 ‘모름’을 숫자 99로 저장합니다. 점수 4, 99, 2에서 AVG(NULLIF(score, 99))는 얼마이며 언제 잘못될까요?",
    "answer": "99가 NULL이 되어 평균은 3입니다. 실제 점수로도 99가 허용된다면 유효한 응답까지 빠지므로 별도 응답 상태가 필요합니다."
  },
  "comparisonTable": {
    "caption": "세 반의 합격률",
    "columns": [
      "반",
      "합격자",
      "응시자",
      "결과"
    ],
    "rows": [
      [
        "A",
        "1",
        "3",
        "약 33.3%"
      ],
      [
        "B",
        "0",
        "0",
        "NULL"
      ],
      [
        "C",
        "0",
        "5",
        "0%"
      ]
    ]
  }
}
---

시험별 합격자 수를 응시자 수로 나눕니다. A반은 응시자 세 명 중 한 명이 합격했고 B반은 신청만 받았을 뿐 아직 아무도 시험을 치르지 않았습니다.

100.0 * passed / NULLIF(taken, 0)에서 A반의 분모는 그대로 3입니다. 소수 계산을 사용하므로 약 33.3%입니다. B반의 분모는 NULL로 바뀌어 나눗셈 결과도 NULL로 남습니다.

응시자가 다섯 명이고 모두 떨어진 C반을 추가합니다. 분모 5는 바뀌지 않습니다. 분자 0을 5로 나눈 결과는 0%입니다.

이후 결과를 평균 낼 때 NULL을 제외할지, 전체 합격자 수를 전체 응시자 수로 나눌지 결정해야 합니다. 두 방식이 반마다 같은 무게를 주는 것은 아닙니다.
