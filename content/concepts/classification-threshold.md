---
{
  "id": "classification-threshold",
  "name": "분류 임계값",
  "aliases": [
    "Classification Threshold",
    "판정 기준",
    "분류 문턱값",
    "결정 임계값"
  ],
  "tags": [
    "거짓 양성",
    "거짓 음성",
    "이진 분류"
  ],
  "domains": [
    "ai"
  ],
  "definition": "분류 임계값은 모델이 낸 점수를 어느 범주로 판정할지 가르는 기준값입니다.",
  "summary": "같은 모델도 기준을 낮추면 더 많은 글을 추천할 수 있습니다. 새로 포함되는 글 중에 실제로 필요한 글과 불필요한 글이 각각 몇 편인지 함께 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "precision-recall"
    },
    {
      "type": "related",
      "id": "dataset-split"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google ML · Thresholds and the confusion matrix",
      "url": "https://developers.google.com/machine-learning/crash-course/classification/thresholding",
      "checked": "2026-12-12",
      "scope": "분류 기준을 높이거나 낮출 때의 양성 판정과 경계값 처리"
    },
    {
      "title": "Google ML · Classification: Accuracy, recall, precision, and related metrics",
      "url": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
      "checked": "2026-12-12",
      "scope": "임계값에 따라 달라지는 정밀도와 재현율"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "A, B, C, D의 점수는 차례로 0.9, 0.7, 0.6, 0.3이고 실제 복습 대상은 A와 C입니다. 기준 이상을 추천합니다. 기준을 0.8에서 0.6으로 내리면 추천 목록과 정밀도·재현율은 어떻게 바뀌나요?",
    "answer": "0.8에서는 A만 추천해 정밀도 1, 재현율 1/2입니다. 0.6에서는 A, B, C를 추천해 정밀도 2/3, 재현율 1입니다. C를 찾는 대신 불필요한 B도 추천합니다."
  },
  "comparisonTable": {
    "caption": "점수가 기준 이상인 글을 추천할 때",
    "columns": [
      "기준",
      "추천",
      "정밀도",
      "재현율"
    ],
    "rows": [
      [
        "0.8",
        "A",
        "1",
        "1/2"
      ],
      [
        "0.7",
        "A, B",
        "1/2",
        "1/2"
      ],
      [
        "0.6",
        "A, B, C",
        "2/3",
        "1"
      ]
    ]
  }
}
---

모델은 복습이 필요한 정도를 0부터 1 사이의 점수로 표시합니다. 점수가 기준과 같을 때도 포함한다고 정합시다. A는 0.9, B는 0.7, C는 0.6, D는 0.3을 받았습니다.

실제 복습 대상은 A와 C입니다. 기준이 0.8이면 A만 추천합니다. 잘못 추천한 것은 없지만 C를 놓쳤습니다. 기준을 0.6으로 내리면 B와 C가 함께 들어옵니다.

이제 필요한 두 편을 전부 찾았지만 불필요한 B도 읽게 됩니다. 시간이 부족한 날에는 이런 추가 부담이 중요할 수 있습니다. 시험 전에 놓치는 글을 줄이고 싶다면 C를 포함한 결과가 더 나을 수 있습니다.

기준을 조금만 올려 0.7로 바꾸면 추천 목록에 A와 B가 남습니다. 정밀도는 2/3에서 1/2로 오히려 낮아집니다. 기준을 높이면 어떤 글이 빠지는지에 따라 정밀도의 변화 방향은 달라질 수 있습니다.
