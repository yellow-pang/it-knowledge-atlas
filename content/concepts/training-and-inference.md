---
{
  "id": "training-and-inference",
  "name": "학습과 추론",
  "aliases": [
    "Training and Inference",
    "모델 학습",
    "모델 추론",
    "학습과추론"
  ],
  "tags": [
    "AI",
    "인공지능",
    "지도 학습",
    "가중치",
    "예측",
    "OpenVINO"
  ],
  "domains": [
    "ai"
  ],
  "definition": "기계 학습에서 학습은 데이터로 예측 규칙을 익히는 과정이고, 추론은 익힌 규칙을 입력에 적용해 결과를 구하는 과정입니다.",
  "summary": "책의 쪽수로 읽는 시간을 예상해 봅시다. 실제로 걸린 시간을 보고 계산식을 고치면 학습입니다. 그 식을 써서 아직 읽지 않은 책의 소요 시간을 구하면 추론입니다.",
  "relations": [],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google 기계 학습 입문 · Supervised Learning",
      "url": "https://developers.google.com/machine-learning/intro-to-ml/supervised",
      "checked": "2026-12-12",
      "scope": "Model, Training, Evaluating, Inference에서 정답을 쓰는 학습·평가와 새 입력 예측을 구분한 부분"
    },
    {
      "title": "Google 기계 학습 단기집중과정 · Gradient descent",
      "url": "https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent",
      "checked": "2026-12-12",
      "scope": "선형 모델에서 예측 오차를 줄이는 방향으로 가중치를 조금씩 바꾸는 단계"
    },
    {
      "title": "OpenVINO · Hello Classification",
      "url": "https://github.com/openvinotoolkit/openvino/blob/master/samples/python/hello_classification/hello_classification.py#L70-L77",
      "checked": "2026-12-12",
      "scope": "이미지 분류 예제의 5~7단계에서 장치용 모델 준비와 추론 호출 구분"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "쪽수에 쪽당 시간을 곱해 읽는 시간을 예측합니다. 10쪽을 20분으로 예상했지만 실제로는 30분이 걸렸습니다. 이 기록만 보고 오차를 줄이려면 쪽당 시간을 어느 쪽으로 바꿔야 할까요? 이후 쪽당 3분으로 8쪽의 시간을 구하는 단계와 결과도 말해 보세요.",
    "answer": "10쪽의 시간을 짧게 예측했으므로 쪽당 시간을 2분에서 늘리는 방향으로 학습합니다. 정해진 값으로 8 × 3 = 24분을 예측하는 과정은 추론입니다."
  },
  "comparisonTable": {
    "caption": "읽는 시간을 예측하는 모델의 두 단계",
    "columns": [
      "기준",
      "지도 학습",
      "추론"
    ],
    "rows": [
      [
        "쓰는 자료",
        "쪽수와 실제 시간",
        "새 책의 쪽수"
      ],
      [
        "하는 일",
        "쪽당 시간 조정",
        "쪽당 시간 적용"
      ],
      [
        "얻는 것",
        "조정한 모델",
        "예상 시간"
      ]
    ]
  }
}
---

입력을 받아 예측값을 계산하는 규칙을 모델이라고 합니다. 아주 단순한 모델로 책의 쪽수에 한 쪽을 읽는 데 걸리는 시간을 곱해 봅시다. 여기서 쪽수는 입력이고, 쪽수에 곱할 값은 학습으로 조정할 수 있는 가중치입니다.

처음에 한 쪽에 2분이 걸린다고 잡으면 10쪽은 20분입니다. 실제 기록은 30분입니다. 예측이 10분 짧았으므로 한 쪽당 시간을 조금 늘려 봅니다. 2.5분으로 바꾸면 예측은 25분이 되어 실제와의 차이가 5분으로 줄어듭니다.

이처럼 입력과 정답을 함께 주고 여러 기록에서 예측 오차를 줄이도록 모델을 조정하는 방법을 지도 학습이라고 합니다. 훈련에 쓰지 않은 기록으로 예측이 얼마나 잘 맞는지 따로 평가할 수도 있습니다.

학습을 마친 값이 쪽당 3분이라고 가정합시다. 새 책 8쪽의 예상 시간은 8 × 3 = 24분입니다. 이 추론에는 실제 걸린 시간이 필요하지 않습니다. 나중에 28분이 걸렸다고 기록해 두어도, 그 기록으로 모델을 다시 조정해야 가중치가 바뀝니다.

사진에서 사물을 알아보는 프로그램도 살펴봅시다. OpenVINO의 이미지 분류 예제는 이미 학습된 모델을 실행 장치에 맞게 준비한 뒤 사진을 넣어 결과를 얻습니다. 모델을 실행할 준비를 하는 단계와 사진에서 사물을 예측하는 단계를 구분할 수 있습니다.
