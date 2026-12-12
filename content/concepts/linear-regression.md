---
{
  "id": "linear-regression",
  "name": "선형 회귀",
  "aliases": [
    "Linear Regression",
    "회귀 모델",
    "선형회귀"
  ],
  "tags": [
    "기울기",
    "절편",
    "수치 예측"
  ],
  "domains": [
    "ai"
  ],
  "definition": "선형 회귀는 입력 특성마다 가중치를 곱하고 그 합에 일정한 값을 더해 수치를 예측하는 방법입니다.",
  "summary": "읽을 쪽수가 한 쪽 늘 때마다 예상 시간이 2분씩 늘고 준비에 3분이 든다고 가정합니다. 이 규칙으로 다섯 쪽을 읽는 시간을 13분으로 예측합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "features-and-labels"
    },
    {
      "type": "compare",
      "id": "classification"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google ML · What is Machine Learning?",
      "url": "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml",
      "checked": "2026-12-12",
      "scope": "Regression의 수치 예측 목표"
    },
    {
      "title": "Google ML · Linear regression",
      "url": "https://developers.google.com/machine-learning/crash-course/linear-regression",
      "checked": "2026-12-12",
      "scope": "특성별 가중치와 절편을 더한 예측식, 학습 중 계수 조정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 쪽마다 2분, 고정 준비 시간 3분인 선형 모델로 여섯 쪽과 일곱 쪽을 읽는 시간을 구하세요. 여섯 쪽에 실제로 18분이 걸렸다면 몇 분을 짧게 예측했나요?",
    "answer": "여섯 쪽은 2 × 6 + 3 = 15분, 일곱 쪽은 17분입니다. 여섯 쪽의 실제 값은 18분이므로 3분 짧게 예측했습니다."
  },
  "comparisonTable": {
    "caption": "같은 글을 두고 묻는 다른 질문",
    "columns": [
      "질문",
      "예측 목표",
      "예시"
    ],
    "rows": [
      [
        "몇 분 걸릴까?",
        "회귀",
        "13분"
      ],
      [
        "10분을 넘길까?",
        "분류",
        "초과"
      ]
    ]
  }
}
---

책을 펴고 노트를 준비하는 시간은 분량에 크게 좌우되지 않는다고 가정합니다. 그 뒤에 걸리는 시간은 쪽수에 비례한다고 보고, 예상 시간은 ‘한 쪽당 시간 × 쪽수 + 준비 시간’으로 계산합니다.

한 쪽당 2분이면 쪽수에 곱하는 가중치는 2입니다. 쪽수가 0일 때 식에 남는 3분은 절편입니다. 이 식에서 쪽수가 하나씩 늘 때 예상 시간은 늘 2분씩 늘어납니다.

다섯 쪽이면 2 × 5 + 3 = 13분입니다. 실제로 16분이 걸렸다면 예측값은 3분 작습니다. 학습에서는 여러 기록의 오차를 종합해 가중치와 절편을 조정합니다.

쉬운 글만 읽은 기록으로 정한 식에 수식이 빽빽한 책을 넣어도 같은 다섯 쪽이면 13분이 나옵니다. 이런 차이를 반영하려면 수식 개수 같은 특성을 더하거나 새 자료에서 잘 맞는지 확인해야 합니다.
