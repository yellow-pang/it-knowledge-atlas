---
{
  "id": "dataframe-selection",
  "name": "행 이름과 위치로 표 선택하기",
  "aliases": [
    "DataFrame Selection",
    "loc",
    "iloc"
  ],
  "tags": [
    "pandas",
    "행 선택"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "pandas의 loc는 행과 열에 붙은 이름으로, iloc는 현재 표에서의 정수 위치로 값을 선택하는 도구입니다.",
  "summary": "행 이름이 숫자여도 몇 번째 행인지를 뜻한다는 보장은 없습니다. 정렬이나 필터링을 거친 표일수록 선택의 기준을 분명히 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-table"
    },
    {
      "type": "related",
      "id": "sql-order-limit"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/user_guide/indexing.html",
      "title": "pandas · Indexing and selecting data",
      "scope": "loc의 이름 기준 선택과 iloc의 정수 위치 및 구간 끝 처리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "반품 건을 지운 뒤 행 이름이 0, 3, 5가 됐습니다. 두 번째 행을 가져올 때 loc[1]이 실패하는 이유는 무엇인가요?",
    "answer": "1이라는 이름이 남아 있지 않습니다. 두 번째 위치는 iloc[1]로 고르고, 이름을 안다면 loc[3]으로 고를 수 있습니다."
  },
  "comparisonTable": {
    "caption": "행 이름이 30과 10과 20인 순서에서 선택 결과",
    "columns": [
      "선택식",
      "결과의 행 이름"
    ],
    "rows": [
      [
        "loc[10]",
        "10"
      ],
      [
        "iloc[0]",
        "30"
      ],
      [
        "loc[30:10]",
        "30과 10"
      ],
      [
        "iloc[0:1]",
        "30"
      ]
    ]
  }
}
---

시험 접수 번호 30, 10, 20이 이 순서로 표의 행 이름에 들어 있습니다. 맨 위 행은 30번이고 10번은 두 번째 행입니다.

표를 df라고 할 때 df.loc[10]은 접수 번호 10을 찾습니다. df.iloc[0]은 위치를 0부터 세므로 접수 번호 30을 고릅니다. 점수순으로 다시 정렬하면 맨 위에 오는 번호는 바뀔 수 있습니다.

여러 행을 구간으로 고를 때도 규칙이 다릅니다. 이 표에서 df.loc[30:10]은 양쪽 이름을 모두 포함해 앞의 두 행을 줍니다. df.iloc[0:1]은 끝 위치를 제외해 첫 행만 줍니다.

행 이름이 중복되면 이름 하나로 여러 행을 받을 수도 있습니다. 접수 번호 하나에 결과 하나를 기대한다면 이름의 유일성부터 확인합니다.
