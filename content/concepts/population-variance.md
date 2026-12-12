---
{
  "id": "population-variance",
  "name": "모분산",
  "aliases": [
    "Population Variance",
    "모집단 분산"
  ],
  "tags": [
    "기술통계",
    "산포"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "모분산은 관심 있는 모집단의 각 값이 모평균에서 얼마나 떨어져 있는지를 제곱해 모집단 전체에 걸쳐 평균한 값입니다.",
  "summary": "평균보다 큰 값과 작은 값의 차이를 부호 그대로 더하면 서로 상쇄됩니다. 차이를 제곱하면 양쪽의 흩어짐을 모두 계산에 남길 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "arithmetic-mean"
    },
    {
      "type": "compare",
      "id": "interquartile-range"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://docs.python.org/3/library/statistics.html#statistics.variance",
      "title": "Python statistics · variance",
      "scope": "전체 모집단에 대한 pvariance 계산",
      "checked": "2026-12-12"
    },
    {
      "url": "https://numpy.org/doc/stable/reference/generated/numpy.var.html",
      "title": "NumPy · var",
      "scope": "평균으로부터 편차 제곱의 합과 ddof가 0인 분모",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "세 창구가 각각 오전에 6명씩 응대했습니다. 응대 인원의 모분산이 0이라면 손님이 없었다는 뜻일까요?",
    "answer": "모든 창구의 인원이 평균 6명과 같아서 편차가 0입니다. 분산 0은 관심 있는 값이 모두 같다는 뜻이고 총인원은 18명입니다."
  }
}
---

하루에 정확히 세 번 가동하는 장비가 있습니다. 오늘 세 번의 예열 시간인 1분, 3분, 5분 전체가 관심 대상입니다. 세 값의 평균은 3분입니다.

각 시간에서 평균을 빼면 -2분, 0분, 2분이 됩니다. 그대로 더하면 0분이라 첫 번째와 마지막 가동의 차이가 드러나지 않습니다. 이 편차들을 제곱하면 4, 0, 4가 되고 평균은 8을 3으로 나눈 약 2.67입니다.

시간을 제곱했으므로 분산의 단위는 분의 제곱입니다. 평균보다 보통 2.67분씩 어긋난다고 읽으면 단위부터 맞지 않습니다.

모든 가동에 준비 시간이 10분씩 더 붙어도 평균이 함께 10분 늘어 각 편차는 그대로입니다. 분산만으로 예열이 전반적으로 오래 걸리는지 알 수는 없습니다.
