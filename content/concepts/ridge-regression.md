---
{
  "id": "ridge-regression",
  "name": "릿지 회귀",
  "aliases": [
    "Ridge Regression",
    "L2 정규화 회귀"
  ],
  "tags": [
    "선형 회귀",
    "규제"
  ],
  "domains": [
    "ai"
  ],
  "definition": "릿지 회귀는 선형 회귀의 오차 제곱합에 계수 제곱합에 비례하는 벌점을 더해 지나치게 큰 계수를 억제하는 방법입니다.",
  "summary": "비슷한 정보를 담은 입력이 여럿이면 계수가 크게 달라도 예측은 비슷할 수 있습니다. 계수 크기에 비용을 두면 작은 자료 변화에 따른 계수 변동을 줄이는 데 도움이 됩니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "linear-regression"
    },
    {
      "type": "prerequisite",
      "id": "feature-standardization"
    },
    {
      "type": "related",
      "id": "overfitting"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Ridge.html",
      "title": "scikit-learn · Ridge",
      "scope": "Ridge의 잔차 제곱합과 L2 계수 제곱합의 가중 목적함수",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "거리 단위를 km에서 m로 바꾸면 예측을 유지하는 계수는 어떻게 바뀌고 벌점은 어떤 영향을 받을까요?",
    "answer": "입력이 1,000배가 되면 같은 기여를 내는 계수는 1,000분의 1입니다. 그 계수의 제곱은 백만분의 1이 되어 규제의 상대적인 영향도 달라집니다."
  }
}
---

온도를 거의 똑같이 재는 센서 두 개로 전력 사용량을 예측합니다. 두 센서가 실제로 같은 값만 낸 표본에서는 계수 4와 0을 쓰든 2와 2를 쓰든 예측에 더해지는 양이 같습니다.

첫 후보의 계수 제곱합은 16이고 둘째는 8입니다. 훈련 오차가 같고 양의 규제 강도를 사용하면 릿지의 목적함수는 둘째 후보에 더 작은 값을 부여합니다.

이 비교는 두 후보 중 어느 쪽이 유리한지 보여 줍니다. 실제 최적화에서는 오차와 벌점을 함께 줄이므로 두 계수의 합까지 4로 고정되는 것은 아닙니다.

입력 단위를 바꾸면 같은 효과를 내는 계수의 크기도 달라집니다. 열마다 단위가 다른 경우 크기를 맞추고 검증 자료로 규제 강도를 정합니다. 너무 큰 벌점은 유용한 신호도 약하게 만듭니다.
