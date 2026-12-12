---
{
  "id": "gradient-boosting-trees",
  "name": "경사 부스팅 트리",
  "aliases": [
    "Gradient Boosting Trees",
    "Gradient Boosted Decision Trees"
  ],
  "tags": [
    "앙상블",
    "결정 트리"
  ],
  "domains": [
    "ai"
  ],
  "definition": "경사 부스팅은 지금까지 만든 모델의 예측에서 손실을 줄일 방향을 계산하고 그 방향을 근사하는 새 모델을 단계마다 더하는 방법입니다.",
  "summary": "얕은 트리 여러 개를 차례로 덧붙여 앞 단계가 설명하지 못한 규칙을 배울 수 있습니다. 앞선 예측이 달라지면 다음 트리의 학습 목표도 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "gradient-descent"
    },
    {
      "type": "prerequisite",
      "id": "decision-tree-gini"
    },
    {
      "type": "compare",
      "id": "bootstrap-aggregation"
    },
    {
      "type": "related",
      "id": "learning-rate"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.GradientBoostingClassifier.html",
      "title": "scikit-learn · GradientBoostingClassifier",
      "scope": "손실의 음의 기울기에 맞추는 단계별 트리 추가와 학습률",
      "checked": "2026-12-12"
    },
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.GradientBoostingRegressor.html",
      "title": "scikit-learn · GradientBoostingRegressor",
      "scope": "제곱오차 회귀에서 잔차를 예측하는 단계",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "배깅처럼 모든 보정 트리의 학습 대상을 처음부터 한 번에 정해 독립적으로 학습해도 될까요?",
    "answer": "각 단계의 학습 대상은 이전 단계까지의 예측에 따라 달라집니다. 앞 단계에서 고친 오차를 반영해야 하므로 기본적인 경사 부스팅의 순서 의존성이 있습니다."
  }
}
---

판매량을 예측하면서 제곱오차를 줄이고 있습니다. 실제 판매량이 30개인데 현재 모형이 22개를 예측했다면 남은 차이는 8개입니다. 여러 상품의 이런 차이를 특성으로 설명하는 트리를 새로 만듭니다.

해당 상품에서 새 트리가 6개만큼의 보정을 제안하고 학습률이 0.1이면 현재 예측에 0.6을 더해 22.6개가 됩니다. 다음 트리를 만들 때는 이 결과를 기준으로 다시 차이를 구합니다.

제곱오차 예시에서는 실제와 예측의 차이가 보정 방향을 알려 줍니다. 다른 손실을 쓰는 분류에서는 해당 손실의 기울기에 맞춰 학습할 값을 정합니다.

작은 학습률은 한 단계의 영향을 줄이지만 충분한 단계가 필요할 수 있습니다. 훈련 손실만 계속 내려가고 검증 손실이 커지는지 살피며 단계를 정합니다.
