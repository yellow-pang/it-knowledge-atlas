---
{
  "id": "neural-network",
  "name": "신경망의 노드와 은닉층",
  "aliases": [
    "Neural Network",
    "인공 신경망",
    "ANN",
    "은닉층"
  ],
  "tags": [
    "노드",
    "가중치",
    "편향",
    "출력층"
  ],
  "domains": [
    "ai"
  ],
  "definition": "신경망은 여러 입력값을 조합해 새 값을 만드는 계산 단위인 노드를 서로 연결한 모델입니다.",
  "summary": "글의 분량과 표 개수로 읽기 시간을 예측할 때 두 입력을 서로 다르게 조합하는 여러 노드를 둘 수 있습니다. 입력과 최종 예측 사이에서 중간 결과를 만드는 층을 은닉층이라고 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "linear-regression"
    },
    {
      "type": "related",
      "id": "transformer"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google ML · Neural networks: Nodes and hidden layers",
      "url": "https://developers.google.com/machine-learning/crash-course/neural-networks/nodes-hidden-layers",
      "checked": "2026-12-12",
      "scope": "입력과 출력 사이의 은닉층 및 개별 노드에 적용하는 가중치와 편향"
    },
    {
      "title": "Google ML · Neural networks: Activation functions",
      "url": "https://developers.google.com/machine-learning/crash-course/neural-networks/activation-functions",
      "checked": "2026-12-12",
      "scope": "여러 층을 쌓을 때 비선형 변환의 역할"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "입력값은 글의 쪽수 3과 표 개수 2입니다. 은닉층의 첫 노드는 쪽수의 두 배에 표 개수를 더하고, 둘째는 두 입력을 더합니다. 별도 변환 없이 출력 노드가 두 결과를 더한다면 중간 값과 최종 값은 얼마인가요?",
    "answer": "첫 노드는 2 × 3 + 2 = 8, 둘째는 3 + 2 = 5를 냅니다. 출력 노드는 두 값을 합해 13을 냅니다."
  }
}
---

글의 쪽수 3과 표 개수 2를 모델 입구에 놓습니다. 두 입력을 받아 계산하는 노드를 두 개 만듭니다. 한 노드는 쪽수에 가중치 2를, 다른 노드는 가중치 1을 줍니다. 두 노드에서 표 개수의 가중치는 모두 1입니다.

첫 노드는 2 × 3 + 1 × 2 = 8, 둘째는 1 × 3 + 1 × 2 = 5를 계산합니다. 각 합에 편향이라는 상수를 더할 수도 있습니다. 여기서는 편향을 모두 0으로 둡니다.

이 두 노드가 은닉층입니다. 출력 노드는 두 중간 값을 입력받아 8 + 5 = 13을 냅니다. 입력에서 출력으로 차례로 값을 구하는 과정을 순전파라고 합니다.

그런데 지금은 3 × 쪽수 + 2 × 표 개수로 계산해도 결과가 같습니다. 이런 곱셈과 덧셈만 반복하면 여러 층의 계산이 한 식으로 합쳐집니다. 복잡한 관계를 나타내려면 중간에서 비선형 변환도 사용합니다.
