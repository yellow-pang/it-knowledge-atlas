---
{
  "id": "confusion-matrix",
  "name": "혼동 행렬",
  "aliases": [
    "Confusion Matrix",
    "오차 행렬",
    "혼동행렬"
  ],
  "tags": [
    "참 양성",
    "거짓 음성",
    "정확도"
  ],
  "domains": [
    "ai"
  ],
  "definition": "혼동 행렬은 실제 범주와 모델이 예측한 범주가 각각 무엇이었는지 교차해 건수를 센 표입니다.",
  "summary": "복습이 필요한 글을 놓친 경우와 이미 아는 글을 또 추천한 경우는 둘 다 오답입니다. 혼동 행렬로 두 실수를 나누면 추천을 어떻게 고칠지 판단할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "classification"
    },
    {
      "type": "related",
      "id": "model-evaluation"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google ML · Thresholds and the confusion matrix",
      "url": "https://developers.google.com/machine-learning/crash-course/classification/thresholding",
      "checked": "2026-12-12",
      "scope": "Confusion matrix에서 실제 범주와 예측 범주로 구분한 네 결과"
    },
    {
      "title": "Google ML · Classification: Accuracy, recall, precision, and related metrics",
      "url": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
      "checked": "2026-12-12",
      "scope": "Accuracy의 분모와 범주별 빈도가 다를 때의 해석"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "복습이 필요한 글을 양성으로 둡니다. 20편 중 실제로 필요한 5편에서 4편을 추천했고, 불필요한 15편에서도 3편을 추천했습니다. 참 양성, 거짓 음성, 거짓 양성, 참 음성과 전체 정확도를 구하세요.",
    "answer": "참 양성 4편, 거짓 음성 1편, 거짓 양성 3편, 참 음성 12편입니다. 정확도는 (4 + 12) ÷ 20 = 80%입니다."
  },
  "comparisonTable": {
    "caption": "양성을 ‘복습 필요’로 정한 글 20편",
    "columns": [
      "실제 상태",
      "추천함",
      "추천 안 함"
    ],
    "rows": [
      [
        "필요",
        "참 양성 4",
        "거짓 음성 1"
      ],
      [
        "불필요",
        "거짓 양성 3",
        "참 음성 12"
      ]
    ]
  }
}
---

먼저 어느 쪽을 양성으로 볼지 정합니다. 글 한 편을 읽고 핵심 질문에 답하지 못하면 복습이 필요하다고 정하고, 이 상태를 양성이라고 합시다. 모델은 그런 글을 미리 골라 추천합니다.

실제로 복습이 필요한 다섯 편 중 네 편은 추천했고 한 편은 빠졌습니다. 맞게 추천한 네 편이 참 양성(TP), 추천하지 않아 놓친 한 편이 거짓 음성(FN)입니다.

나머지 열다섯 편 중 세 편은 이미 아는데도 추천했습니다. 이 세 편이 거짓 양성(FP)입니다. 이미 알고 있어 추천에서도 뺀 열두 편은 참 음성(TN)입니다.

전체에서 맞힌 비율인 정확도는 16/20입니다. 필요 여부와 무관하게 아무것도 추천하지 않아도 15/20을 맞힙니다. 하지만 그때는 정작 복습이 필요한 다섯 편을 모두 놓칩니다.
