---
{
  "id": "backpropagation",
  "name": "역전파",
  "aliases": [
    "Backpropagation",
    "Back Propagation",
    "오차 역전파",
    "역전파 알고리즘"
  ],
  "tags": [
    "연쇄 법칙",
    "자동 미분",
    "PyTorch"
  ],
  "domains": [
    "ai"
  ],
  "definition": "역전파는 신경망의 출력에서 입력 쪽으로 계산을 거슬러 가며 각 가중치가 손실에 미치는 영향인 기울기를 구하는 방법입니다.",
  "summary": "중간 값이 바뀌면 예측값이 바뀌고 그 결과 손실도 달라집니다. 각 단계에서의 변화율을 차례로 곱하면 앞쪽 가중치의 기울기도 구할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "neural-network"
    },
    {
      "type": "prerequisite",
      "id": "gradient-descent"
    },
    {
      "type": "related",
      "id": "activation-function"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google ML · Neural Networks: Training using backpropagation",
      "url": "https://developers.google.com/machine-learning/crash-course/neural-networks/backpropagation",
      "checked": "2026-12-12",
      "scope": "여러 층에서 손실 기울기를 구하는 역전파"
    },
    {
      "title": "PyTorch · Automatic Differentiation with torch.autograd",
      "url": "https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html",
      "checked": "2026-12-12",
      "scope": "Computing Gradients의 loss.backward()와 매개변수별 grad"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "가중치 w를 세 배로 한 값이 예측값입니다. 현재 예측값에 대한 손실의 기울기는 4입니다. w에 대한 손실의 기울기는 얼마인가요? 기울기를 계산한 순간에 w도 바뀌나요?",
    "answer": "예측값이 w의 세 배이므로 4 × 3 = 12입니다. 역전파는 기울기를 구하며 실제로 값을 바꾸려면 별도의 갱신 단계가 필요합니다."
  }
}
---

계산이 한 줄로 이어진 아주 작은 모델을 봅시다. 가중치 w에 3을 곱해 예측값을 구합니다. 정답이 4일 때 손실은 ‘예측값에서 4를 뺀 값의 제곱’입니다.

먼저 w = 2를 넣어 앞으로 계산합니다. 예측값은 6, 손실은 (6 − 4)² = 4입니다. 이제 손실에서 출발해 어떤 숫자가 얼마나 영향을 주는지 거꾸로 살핍니다.

예측값에 대한 손실의 기울기는 2 × (6 − 4) = 4입니다. w에 대한 예측값의 기울기는 3입니다. 두 변화율을 곱하는 연쇄 법칙에 따라 w에 대한 손실의 기울기는 4 × 3 = 12입니다.

PyTorch에서는 보통 loss.backward()로 기울기를 계산하고 가중치의 grad에서 확인합니다. 그다음에 경사 하강법으로 값을 조정할 수 있습니다. 예를 들어 학습률 0.01이면 w를 2 − 0.01 × 12 = 1.88로 바꿉니다.
