---
{
  "id": "activation-function",
  "name": "활성화 함수와 ReLU",
  "aliases": [
    "Activation Function",
    "ReLU",
    "Rectified Linear Unit",
    "렐루"
  ],
  "tags": [
    "비선형성",
    "은닉층",
    "정류 선형 단위"
  ],
  "domains": [
    "ai"
  ],
  "definition": "활성화 함수는 신경망 노드가 계산한 값을 다음 단계로 넘기기 전에 정해진 규칙에 따라 바꾸는 함수입니다.",
  "summary": "ReLU는 입력이 음수이면 0을 내고 양수이면 입력을 그대로 보냅니다. 경계를 기준으로 서로 다른 계산을 하므로 값이 어느 정도 커진 뒤에만 나타나는 효과를 모델에 담을 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "neural-network"
    },
    {
      "type": "related",
      "id": "gradient-descent"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google ML · Neural networks: Activation functions",
      "url": "https://developers.google.com/machine-learning/crash-course/neural-networks/activation-functions",
      "checked": "2026-12-12",
      "scope": "비선형 활성화 함수와 ReLU의 구간별 계산, 여러 층의 표현력"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "노드가 입력 x로 먼저 2x − 6을 계산하고 ReLU를 적용합니다. x가 1, 3, 5일 때 결과와 ReLU를 생략했을 때 결과를 각각 구하세요.",
    "answer": "2x − 6은 차례로 −4, 0, 4입니다. ReLU를 적용하면 음수만 0으로 바뀌어 0, 0, 4가 됩니다. 생략하면 −4, 0, 4가 그대로 나옵니다."
  }
}
---

어느 강의실에서 노트를 펼치면 처음 세 쪽까지는 책상 위에 다 들어갑니다. 네 쪽부터는 한 쪽 늘 때마다 정리에 2분 더 걸린다고 가정합니다. 추가 시간은 0보다 작아질 수 없습니다.

쪽수를 x라고 하면 2 × (x − 3)은 네 쪽에서 2, 다섯 쪽에서 4가 됩니다. 그러나 한 쪽을 넣으면 −4분이라는 어색한 값이 나옵니다.

ReLU는 입력 z와 0 중 큰 쪽을 내보냅니다. 앞의 계산에 ReLU를 붙이면 한 쪽일 때 0분, 세 쪽일 때 0분, 다섯 쪽일 때 4분이 됩니다.

세 쪽을 기준으로 그래프의 기울기가 0에서 2로 바뀝니다. 이처럼 하나의 직선으로 표현할 수 없는 변환을 비선형 변환이라고 합니다. 여러 노드에 다른 기준점을 두면 변화가 꺾이는 구간을 더 만들 수 있습니다.
