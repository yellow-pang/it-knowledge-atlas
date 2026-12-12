---
{
  "id": "regression-loss",
  "name": "회귀 손실과 평균제곱오차",
  "aliases": [
    "MSE",
    "Mean Squared Error",
    "MAE",
    "Mean Absolute Error",
    "평균 제곱 오차",
    "평균 절대 오차"
  ],
  "tags": [
    "손실 함수",
    "예측 오차"
  ],
  "domains": [
    "ai"
  ],
  "definition": "회귀 손실은 예측한 수치가 실제 값에서 어긋난 정도를 하나의 값으로 나타내는 기준입니다.",
  "summary": "평균절대오차는 틀린 만큼을 더해 평균을 내고, 평균제곱오차는 각 차이를 제곱해서 평균을 냅니다. 가끔 크게 틀리는 경우를 얼마나 무겁게 볼지에 따라 모델의 평가가 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "linear-regression"
    },
    {
      "type": "related",
      "id": "overfitting"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google ML · Linear regression: Loss",
      "url": "https://developers.google.com/machine-learning/crash-course/linear-regression/loss",
      "checked": "2026-12-12",
      "scope": "MAE와 MSE의 수식 및 큰 오차에 부여되는 가중 효과"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "실제 읽기 시간이 두 번 모두 10분입니다. 모델 A는 8분과 12분, B는 10분과 14분으로 예측했습니다. 각 모델의 평균절대오차와 평균제곱오차를 구하고 둘 중 어느 기준이 큰 실수에 더 민감한지 설명하세요.",
    "answer": "A의 절대오차는 2와 2, B는 0과 4이므로 둘 다 평균 2분입니다. 제곱한 값의 평균은 A가 4분², B가 8분²입니다. 제곱하면 큰 오차의 영향이 더 커집니다."
  }
}
---

실제로 10분 걸린 두 글을 각각 8분, 12분 걸린다고 예측했습니다. 예측값에서 실제 값을 빼면 −2분과 +2분입니다. 단순 평균은 0분이지만 두 번 다 틀렸습니다.

부호를 떼면 오차가 서로 상쇄되지 않습니다. 절댓값을 평균한 평균절대오차(MAE)는 (2 + 2) ÷ 2 = 2분입니다.

차이를 각각 제곱한 뒤 평균한 값을 평균제곱오차(MSE)라고 합니다. 두 글에 대해 (4 + 4) ÷ 2 = 4입니다. 분 단위를 제곱했으므로 4분을 틀렸다는 뜻으로 읽으면 안 됩니다.

다른 모델이 10분과 14분을 예측하면 평균절대오차는 여전히 2분입니다. 그러나 평균제곱오차는 (0 + 16) ÷ 2 = 8입니다. 오차가 한 곳에 몰릴수록 제곱하는 기준에서는 손해가 커집니다.
