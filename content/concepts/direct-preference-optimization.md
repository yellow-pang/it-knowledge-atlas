---
{
  "id": "direct-preference-optimization",
  "name": "직접 선호 최적화",
  "aliases": [
    "DPO",
    "Direct Preference Optimization",
    "직접선호최적화"
  ],
  "tags": [
    "선호 데이터",
    "기준 모델",
    "응답 쌍"
  ],
  "domains": [
    "ai"
  ],
  "definition": "직접 선호 최적화는 같은 입력에 대한 두 응답 중 어느 쪽을 더 선호하는지 기록한 자료로 언어 모델을 조정하는 방법입니다.",
  "summary": "같은 글을 읽고 만든 두 질문 중 하나에만 정답이 드러난다면 정답을 숨긴 쪽을 고를 수 있습니다. DPO는 이런 선택을 학습해 원하는 응답을 상대적으로 더 선호하도록 조정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "supervised-fine-tuning"
    },
    {
      "type": "compare",
      "id": "supervised-fine-tuning"
    },
    {
      "type": "related",
      "id": "model-evaluation"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Hugging Face TRL · DPO Trainer",
      "url": "https://huggingface.co/docs/trl/dpo_trainer",
      "checked": "2026-12-12",
      "scope": "Preference dataset과 How it works에서 동일한 입력의 두 응답, 기준 모델 대비 선호 반영 목표"
    },
    {
      "title": "Rafailov 외 · Direct Preference Optimization: Your Language Model is Secretly a Reward Model",
      "url": "https://arxiv.org/abs/2305.18290",
      "checked": "2026-12-12",
      "scope": "선호 쌍을 이용해 별도 보상 모델 학습 없이 언어 모델을 조정하는 방식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "‘서울은 한국의 수도다. 정답을 숨겨 질문만 만드세요’에 A는 ‘한국의 수도는 어디인가요?’, B는 ‘한국의 수도는 서울이죠?’입니다. 정답 노출을 기준으로 어느 쪽을 선호하나요? DPO와 한 가지 모범 답만 쓰는 지도 미세 조정에서 예시를 어떻게 구성하나요?",
    "answer": "A는 정답을 숨기므로 A를 선호합니다. DPO에는 같은 입력과 선호 응답 A, 비선호 응답 B를 함께 기록합니다. 한 가지 모범 답을 쓰는 지도 미세 조정에는 입력과 목표 응답 A를 기록합니다."
  },
  "comparisonTable": {
    "caption": "같은 질문 생성 과제에 쓰는 학습 예시",
    "columns": [
      "구분",
      "응답 자료",
      "학습 기준"
    ],
    "rows": [
      [
        "지도 미세 조정 예시",
        "모범 응답 A",
        "A의 토큰 예측"
      ],
      [
        "기본 DPO 예시",
        "선호 A와 비선호 B",
        "기준 모델 대비 두 응답의 상대적 선호"
      ]
    ]
  }
}
---

‘물은 얼면 얼음이 된다’는 글에서 질문만 만들도록 했습니다. A는 ‘물이 얼면 무엇이 되나요?’이고 B는 ‘물이 얼면 얼음이 되나요?’입니다. 학습자가 스스로 물질의 이름을 떠올리게 하려면 A가 더 적절합니다.

한 예시에 같은 지시와 원문, 선택한 A, 선택하지 않은 B를 담습니다. 두 응답을 만들 때 입력 지시가 달랐거나 한쪽에만 원문을 더 주었다면 어떤 점 때문에 선택했는지 해석하기 어려워집니다.

기본 DPO에서는 비교의 출발점이 되는 기준 모델을 둡니다. 학습할 모델이 A와 B에 부여하는 로그 확률의 차이를 기준 모델의 차이와 비교해 선호한 A 쪽으로 간격을 키우도록 학습합니다. 점수를 매기는 별도 보상 모델을 먼저 훈련할 필요가 없습니다.

여기서 B가 밀린 이유는 답을 노출했기 때문입니다. B에 든 사실이 틀렸다는 뜻은 아닙니다. 실제로는 선택 기준을 기록하고 처음 보는 글에서도 질문이 정확한지와 답을 숨겼는지를 각각 평가합니다.
