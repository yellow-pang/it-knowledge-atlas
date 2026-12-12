---
{
  "id": "as-frequency",
  "name": "일정한 시간 간격으로 행 맞추기",
  "aliases": [
    "asfreq",
    "시계열 빈도 변환"
  ],
  "tags": [
    "시계열",
    "pandas"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "시계열 빈도 변환은 일정한 간격으로 기준 시각을 만들고 그 시각과 정확히 맞는 관측을 배치하는 작업입니다.",
  "summary": "빠진 시간대를 찾고 싶다면 먼저 언제 기록이 있어야 했는지 정합니다. 같은 구간 안에 들어온 여러 값을 요약하는 작업과는 계산 방식이 다릅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "datetime-parsing"
    },
    {
      "type": "prerequisite",
      "id": "dataframe-reindex"
    },
    {
      "type": "compare",
      "id": "index-interpolation"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.DataFrame.asfreq.html",
      "title": "pandas · DataFrame.asfreq",
      "scope": "DatetimeIndex에서 asfreq가 만드는 시작과 끝 기준의 새 인덱스와 결측 처리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "8시부터 측정할 계획이었는데 첫 기록이 8시 7분입니다. asfreq('1h')를 쓰면 어떤 시각을 기준으로 행이 생기나요?",
    "answer": "날짜·시간 인덱스의 첫 기록인 8시 7분부터 한 시간 간격으로 생깁니다. 매 정각 자료가 필요하면 별도로 정각 목록을 만들어 맞춥니다."
  }
}
---

기압계가 9시, 9시 15분, 9시 45분에 측정값을 남겼습니다. 원래 15분마다 기록하기로 했다면 9시 30분이 빠져 있습니다.

측정 시각을 중복 없는 날짜·시간 인덱스로 두고 pandas의 asfreq('15min')를 적용합니다. 첫 시각에서 마지막 시각까지 15분 간격으로 네 자리가 생기고 9시 30분에는 결측이 표시됩니다.

9시 31분에 늦게 들어온 기록을 추가해도 자동으로 9시 30분에 배치되지는 않습니다. 새 인덱스의 시각과 일치하지 않는 기록은 결과에 남지 않을 수 있습니다.

첫 기록 자체가 늦으면 기준 간격도 그 시각에서 시작할 수 있습니다. 정해진 근무 시간 전체를 확인하려면 근무 시작과 끝으로 만든 시간 목록에 맞춰 재색인하는 편이 명확합니다.
