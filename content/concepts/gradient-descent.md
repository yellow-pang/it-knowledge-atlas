---
{
  "id": "gradient-descent",
  "name": "경사 하강법",
  "aliases": [
    "Gradient Descent",
    "경사하강법",
    "GD"
  ],
  "tags": [
    "기울기",
    "가중치 갱신",
    "최적화"
  ],
  "domains": [
    "ai"
  ],
  "definition": "경사 하강법은 손실이 커지는 방향을 기울기로 구하고 그 반대쪽으로 모델의 값을 조금씩 조정하는 최적화 방법입니다.",
  "summary": "이 예에서는 조정할 값 w가 곧 예측값입니다. w를 조금 키울수록 손실이 줄어드는 구간에서는 기울기가 음수여서 갱신 후 w가 커집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "regression-loss"
    },
    {
      "type": "related",
      "id": "training-and-inference"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google ML · Linear regression: Gradient descent",
      "url": "https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent",
      "checked": "2026-12-12",
      "scope": "손실 기울기 계산과 반대 방향으로 반복 갱신하는 과정"
    },
    {
      "title": "Google ML · Linear regression: Hyperparameters",
      "url": "https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters",
      "checked": "2026-12-12",
      "scope": "학습률과 기울기의 곱을 갱신에 쓰는 방법"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "조정할 값 w는 1이고 손실은 (w − 3)²입니다. 현재 기울기는 −4이고 학습률은 0.25입니다. w에서 학습률과 기울기를 곱한 값을 한 번 빼면 w와 손실은 각각 어떻게 바뀌나요?",
    "answer": "w는 1 − 0.25 × (−4) = 2로 커집니다. 손실은 (1 − 3)² = 4에서 (2 − 3)² = 1로 줄어듭니다."
  }
}
---

조정할 숫자가 하나뿐인 작은 모델을 생각해 봅시다. 모델은 언제나 w를 예측하고 정답은 3입니다. 손실을 (w − 3)²으로 정하면 w가 3에서 멀어질수록 손실이 커집니다.

기울기는 w를 아주 조금 늘렸을 때 손실이 어느 쪽으로 얼마나 가파르게 변하는지 나타냅니다. 이 식의 기울기는 2 × (w − 3)입니다. w가 1이면 −4이므로 값을 키우는 쪽에서 손실이 작아집니다.

움직이는 크기를 조절하는 수인 학습률을 0.25로 정합니다. 새 값은 ‘현재 값 − 학습률 × 기울기’이므로 1 − 0.25 × (−4) = 2입니다.

다음에는 새 위치인 2에서 기울기를 다시 구합니다. 이번에는 −2이므로 2에서 2.5로 움직입니다. 기울기를 처음의 −4로 고정하면 최소점을 지난 뒤에도 같은 방향으로 움직여 손실을 다시 키울 수 있습니다.
