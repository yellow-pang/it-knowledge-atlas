---
{
  "id": "pearson-correlation",
  "name": "피어슨 상관계수",
  "aliases": [
    "Pearson Correlation",
    "피어슨 적률상관계수"
  ],
  "tags": [
    "통계",
    "선형 관계"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "피어슨 상관계수는 두 변수의 공분산을 각각의 표준편차의 곱으로 나누어 직선 관계의 방향과 강도를 나타낸 값입니다.",
  "summary": "두 변수 모두 변동이 있을 때 결과는 -1에서 1 사이입니다. 0에 가깝다는 이유만으로 한 변수가 다른 변수와 무관하다고 결론 내리기 어렵습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sample-covariance"
    },
    {
      "type": "prerequisite",
      "id": "standard-deviation"
    },
    {
      "type": "compare",
      "id": "cosine-similarity"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.pearsonr.html",
      "title": "SciPy · pearsonr",
      "scope": "pearsonr의 선형 관계 측정과 상수 입력 및 비선형 관계의 해석 한계",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "기온을 섭씨에서 화씨로 변환하면 판매량과의 피어슨 상관계수가 더 커질까요?",
    "answer": "같은 관측을 양수 배율로 바꾸고 일정한 값을 더하면 편차의 배율이 분자와 분모에서 상쇄됩니다. 반올림 오차가 없다면 상관계수는 그대로입니다."
  }
}
---

기계의 조절 위치를 -2, -1, 0, 1, 2로 바꾸며 진동을 쟀습니다. 진동의 크기는 각각 4, 1, 0, 1, 4입니다. 가운데에서 가장 작고 양쪽 끝에서 커집니다.

위치의 평균은 0이라 양쪽의 위치 편차가 반대입니다. 크기가 같은 두 위치에서는 진동 값이 같아 각 편차의 곱도 서로 상쇄됩니다. 공분산이 0이어서 피어슨 상관계수는 0입니다.

이 자료에서는 위치를 제곱하면 진동을 정확히 구할 수 있습니다. 직선 하나로 요약되지 않는 관계는 산점도나 원래 값의 규칙을 살펴야 보입니다.

모든 관측의 위치가 같다면 위치의 표준편차가 0이 됩니다. 이때는 분모가 0이어서 상관계수를 정할 수 없습니다. 관계가 없는 경우로 간주해 0을 입력하지 않도록 합니다.
