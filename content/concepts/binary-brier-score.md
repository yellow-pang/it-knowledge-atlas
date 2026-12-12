---
{
  "id": "binary-brier-score",
  "name": "이진 브라이어 점수",
  "aliases": [
    "Brier Score",
    "브라이어 손실"
  ],
  "tags": [
    "확률 평가",
    "손실 함수"
  ],
  "domains": [
    "ai"
  ],
  "definition": "이진 브라이어 점수는 예측한 양성 확률과 실제 양성 여부를 나타내는 0 또는 1의 차이를 제곱한 뒤 평균한 값입니다.",
  "summary": "양성 확률 하나로 계산하는 방식에서는 모든 예측이 정확히 맞으면 0이고 완전히 반대면 1입니다. 확률이 얼마나 빗나갔는지를 판정 기준 없이 평가합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "logistic-regression"
    },
    {
      "type": "compare",
      "id": "binary-log-loss"
    },
    {
      "type": "related",
      "id": "regression-loss"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html",
      "title": "scikit-learn · brier_score_loss",
      "scope": "이진 분류에서 양성 확률과 실제 0 또는 1 사이의 평균제곱오차",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "실제로 일어난 사건에 0.7을 준 경우와 일어나지 않은 사건에 0.3을 준 경우 어느 쪽의 제곱오차가 더 큰가요?",
    "answer": "두 경우 모두 정답과의 거리가 0.3이므로 제곱오차는 0.09입니다. 양성 확률과 실제 결과의 차이를 기준으로 계산합니다."
  }
}
---

배송 두 건에 대해 지연 확률을 각각 0.8과 0.3으로 예측했습니다. 첫 건은 실제로 늦었고 둘째는 제시간에 도착했습니다. 실제 지연 여부를 1과 0으로 기록합니다.

첫 건의 차이는 -0.2라 제곱하면 0.04입니다. 둘째는 0.3을 제곱해 0.09입니다. 두 값을 더하고 2로 나누면 브라이어 점수는 0.065입니다.

둘 다 0.5 기준으로는 맞힌 예측입니다. 같은 결과에 대해 0.6과 0.4로 예측해도 판정은 같지만 제곱오차 평균은 0.16으로 더 큽니다. 판정만 비교할 때 보이지 않던 차이가 드러납니다.

자료 전체의 발생률에 따라 평가의 난도가 달라집니다. 같은 검증 자료에서 언제나 훈련 자료의 전체 발생률을 예측값으로 쓰는 간단한 기준과도 비교하고, 확률대별로 편향이 있는지 살펴봅니다.
