---
{
  "id": "learning-rate",
  "name": "학습률",
  "aliases": [
    "Learning Rate",
    "학습 속도 계수",
    "러닝 레이트"
  ],
  "tags": [
    "하이퍼파라미터",
    "수렴",
    "발산"
  ],
  "domains": [
    "ai"
  ],
  "definition": "학습률은 경사 하강법에서 계산한 기울기를 모델의 값에 얼마나 크게 반영할지 정하는 수입니다.",
  "summary": "같은 출발점과 기울기를 쓰더라도 학습률이 크면 한 번에 멀리 움직입니다. 최솟값을 지나쳐 반대편으로 갔다가 전보다 더 큰 손실을 볼 수도 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "gradient-descent"
    },
    {
      "type": "related",
      "id": "overfitting"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google ML · Linear regression: Hyperparameters",
      "url": "https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters",
      "checked": "2026-12-12",
      "scope": "Learning rate와 가중치 변화 크기, 너무 작은 값과 큰 값의 영향"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "손실은 (w − 3)²이고 출발점 w = 1에서 기울기는 −4입니다. 출발점에서 학습률을 각각 0.25와 1.25로 놓고 한 번씩 갱신하세요. 어느 경우에 손실이 처음보다 커지나요?",
    "answer": "학습률 0.25이면 w = 2이고 손실은 1입니다. 1.25이면 w = 6이고 손실은 9입니다. 처음 손실은 4였으므로 둘째 경우에 더 커집니다."
  }
}
---

손실이 (w − 3)²이라면 w가 3일 때 손실이 0입니다. w = 1에서 시작하면 기울기는 −4입니다. 같은 출발점에서 학습률만 바꿔 한 걸음씩 움직여 봅시다.

학습률이 0.01이면 변화량의 크기는 0.04입니다. 새 값 1.04는 목표에 가까워졌지만 아직 이동할 거리가 많이 남았습니다. 학습률 0.25에서는 새 값이 2가 됩니다.

이번에는 학습률을 1.25로 잡습니다. 새 값은 1 − 1.25 × (−4) = 6입니다. 3을 지나친 뒤 처음보다 더 멀어졌습니다. 다음 단계에서는 기울기가 6으로 바뀌어 6 − 1.25 × 6 = −1.5까지 갑니다.

반대쪽으로 넘어갔다는 사실만으로 실패라고 판단할 수는 없습니다. 학습률 0.75로 1에서 4로 가면 3을 지났지만 손실은 4에서 1로 줄어듭니다. 학습률을 정할 때는 여러 단계의 손실을 함께 살펴야 합니다.
