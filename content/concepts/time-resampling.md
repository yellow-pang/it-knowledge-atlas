---
{
  "id": "time-resampling",
  "name": "고정 시간 구간별 집계",
  "aliases": [
    "Time Resampling",
    "resample"
  ],
  "tags": [
    "시계열",
    "pandas"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "시간 구간 집계는 시각이 들어 있는 관측을 일정한 시간대별로 나눈 뒤 각 구간에서 합계나 건수 등을 계산하는 작업입니다.",
  "summary": "구간을 어떤 시각으로 표시하는지와 경계에 놓인 사건을 어느 쪽에 넣는지는 서로 따로 정할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "as-frequency"
    },
    {
      "type": "related",
      "id": "sql-aggregate"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.DataFrame.resample.html",
      "title": "pandas · DataFrame.resample",
      "scope": "resample의 rule과 closed 및 label이 정하는 시간 구간과 결과 이름",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "매일 0시부터 다음 날 0시 직전까지를 집계한 뒤 다음 날 날짜를 붙였습니다. 날짜만 바꾸면 자정의 거래도 이전 날로 옮겨갈까요?",
    "answer": "결과의 이름을 바꿔도 이미 정한 구간 소속은 바뀌지 않습니다. 어느 쪽이 경계를 포함할지는 구간을 만들 때 결정합니다."
  }
}
---

무인 매장에 9시 2분에 2명, 9시 59분에 3명, 10시 정각에 1명이 들어왔습니다. 한 시간마다 방문자를 집계하고 보고서에는 구간이 끝나는 시간을 적으려 합니다.

pandas의 resample에 '1h', closed='left', label='right'를 지정해 합산합니다. 시작 시각을 포함하므로 9시 이상 10시 미만에 들어온 5명이 첫 구간에 들어갑니다.

이 결과의 이름은 끝 시각인 10시입니다. 정작 10시 정각 방문자 한 명은 다음 구간에 포함돼 11시라는 이름 옆에 나타납니다. 이름만 보고 10시 정각까지 포함됐다고 해석하면 다른 보고서와 수치가 어긋납니다.

구간을 비교할 때는 시작 기준과 시간대도 맞춥니다. 기준이 한쪽은 정각이고 다른 쪽은 매시 30분이면 같은 한 시간 단위여도 집계 대상이 달라집니다.
