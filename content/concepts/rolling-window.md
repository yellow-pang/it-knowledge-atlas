---
{
  "id": "rolling-window",
  "name": "최근 관측을 따라 움직이는 계산 구간",
  "aliases": [
    "Rolling Window",
    "이동 창"
  ],
  "tags": [
    "시계열",
    "pandas"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "이동 창은 각 관측 시점을 따라 계산에 넣을 과거 자료의 범위를 갱신하며 합계나 평균을 구하는 방식입니다.",
  "summary": "최근 세 건과 최근 세 분은 자료의 간격이 불규칙할 때 전혀 다른 사건을 담습니다. 관측 수를 고정할지 시간 길이를 고정할지 결정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "time-resampling"
    },
    {
      "type": "related",
      "id": "sql-window-frame"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.DataFrame.rolling.html",
      "title": "pandas · DataFrame.rolling",
      "scope": "rolling의 정수 창과 시간 창 및 min_periods와 closed 조건",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "측정 간격이 들쑥날쑥한 장비에서 최근 24개 값의 평균을 하루 평균으로 써도 될까요?",
    "answer": "24개가 어느 시간 길이에 걸치는지 알 수 없습니다. 하루 범위를 먼저 지정하고 각 측정이 대표하는 시간의 길이도 고려해야 합니다."
  },
  "comparisonTable": {
    "caption": "마지막 요청 시점에서 작업량 비교",
    "columns": [
      "기준",
      "포함한 요청 시각",
      "합계"
    ],
    "rows": [
      [
        "최근 세 건",
        "9시와 9시 1분과 9시 10분",
        "14장"
      ],
      [
        "최근 3분",
        "9시 10분",
        "8장"
      ]
    ]
  }
}
---

작업 요청이 9시, 9시 1분, 9시 10분에 들어왔습니다. 각각 처리할 문서 수는 2장, 4장, 8장입니다. 마지막 요청이 왔을 때 최근 작업량을 계산합니다.

pandas의 rolling(3)으로 세 건의 합을 구하면 14장입니다. 시간순 인덱스에서 rolling('3min')을 쓰면 기본 경계에서 9시 7분을 초과해 9시 10분까지 들어온 마지막 8장만 포함합니다.

정수로 세 건을 지정하면 기본적으로 첫째와 둘째 위치에는 관측이 모자라 결과가 비어 있습니다. min_periods로 계산에 필요한 최소 관측 수를 따로 지정할 수 있습니다.

이동 구간은 서로 겹칠 수 있습니다. 여러 시점의 최근 합계를 다시 더하면 같은 요청을 여러 번 세게 되므로 하루 총량은 원자료에서 구합니다.
