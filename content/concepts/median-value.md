---
{
  "id": "median-value",
  "name": "중앙값",
  "aliases": [
    "Median",
    "중위수"
  ],
  "tags": [
    "기술통계",
    "대표값"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "중앙값은 값을 순서대로 나열했을 때 가운데에 놓이는 대표값으로, 짝수 개의 수치 자료에서는 보통 가운데 두 값의 평균을 씁니다.",
  "summary": "유난히 오래 걸린 한 건이 더 길어져도 가운데 순서가 바뀌지 않으면 중앙값은 유지됩니다. 대기 시간의 중심과 긴 대기 사례를 함께 설명합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "arithmetic-mean"
    },
    {
      "type": "related",
      "id": "statistical-outlier"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://docs.python.org/3/library/statistics.html#statistics.median",
      "title": "Python statistics · median",
      "scope": "median이 정렬한 자료의 가운데 값 또는 두 가운데 값의 평균을 취하는 방식",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 가게의 오전과 오후 대기 중앙값을 각각 구했습니다. 이 둘의 평균이 하루 중앙값을 보장할까요?",
    "answer": "시간대별 건수와 각 대기 시간의 순서 정보가 사라졌습니다. 하루 전체의 가운데 위치를 찾으려면 합친 자료의 분포가 필요합니다."
  }
}
---

민원 창구에서 다섯 사람이 4분, 25분, 1분, 5분, 2분씩 기다렸습니다. 시간순으로 접수한 세 번째 사람의 대기 시간은 1분이지만 대기 시간 자체를 정렬하면 1, 2, 4, 5, 25입니다.

중앙값은 정렬한 세 번째 값인 4분입니다. 가장 긴 대기가 25분에서 85분으로 늘어도 가운데 값은 4분 그대로입니다. 긴 대기를 겪은 사람의 불편은 중앙값만 보면 드러나지 않습니다.

여섯 번째로 7분 기다린 사람을 추가하면 가운데 두 수가 4와 5가 됩니다. 보통 이 둘의 평균 4.5분을 보고하므로 실제로 한 사람이 기다린 시간과 정확히 일치하지 않을 수 있습니다.

자료가 어디까지 퍼져 있는지도 중요하면 중앙값과 함께 사분위수나 긴 대기의 건수를 제시합니다.
