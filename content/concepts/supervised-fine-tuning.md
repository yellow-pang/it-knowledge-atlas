---
{
  "id": "supervised-fine-tuning",
  "name": "지도 미세 조정",
  "aliases": [
    "SFT",
    "Supervised Fine-Tuning",
    "지도 미세조정",
    "지도 파인튜닝"
  ],
  "tags": [
    "훈련 예시",
    "응답 토큰",
    "지시 학습"
  ],
  "domains": [
    "ai"
  ],
  "definition": "지도 미세 조정은 이미 학습한 모델에 입력과 바람직한 출력의 예시를 보여 주며 원하는 과제를 익히도록 가중치를 추가로 학습하는 방법입니다.",
  "summary": "학습 카드에서 답을 먼저 보여 주지 않도록 질문만 쓰는 예시를 여러 개 준비합니다. 모델이 예시의 응답을 잘 예측하도록 학습하고 처음 보는 글에서도 답을 숨기는지 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "language-pretraining"
    },
    {
      "type": "related",
      "id": "prompt-engineering"
    },
    {
      "type": "related",
      "id": "model-evaluation"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Hugging Face LLM Course · How do Transformers work?",
      "url": "https://huggingface.co/learn/llm-course/chapter1/4",
      "checked": "2026-12-12",
      "scope": "이미 학습한 가중치에서 특정 자료로 추가 훈련하는 방식"
    },
    {
      "title": "Hugging Face TRL · SFT Trainer",
      "url": "https://huggingface.co/docs/trl/sft_trainer",
      "checked": "2026-12-12",
      "scope": "프롬프트와 응답 쌍의 자료 형식, 응답 토큰에만 손실을 적용하는 설정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "학습 예시가 입력 ‘2와 3을 더하면 5입니다. 질문만 만드세요’와 목표 응답 ‘2와 3을 더하면 얼마인가요?’입니다. 응답 토큰에만 손실을 적용하면 입력은 어떤 역할을 하나요? 매번 요청할 때 예시를 보여 주는 방법과 어떤 차이가 있나요?",
    "answer": "입력은 응답을 예측할 문맥으로 쓰고 목표 응답의 토큰에서 예측 오차를 계산합니다. 미세 조정은 이 오차로 가중치를 학습합니다. 추론 요청에만 예시를 덧붙이면 그 요청의 문맥을 바꾸며 이 과정 자체로 가중치를 갱신하지 않습니다."
  }
}
---

학습 카드 앞면에 쓸 질문을 만드는 모델을 준비합니다. 입력은 ‘물이 얼면 얼음이 됩니다. 질문만 작성하세요’이고 목표 응답은 ‘물이 얼면 무엇이 되나요?’입니다.

다른 주제에서도 같은 규칙을 지킨 입력과 응답을 모읍니다. 응답에 정답을 적어 둔 예시가 섞여 있으면 모델은 질문만 내라는 지시와 어긋난 답까지 학습할 수 있습니다.

Hugging Face TRL의 SFTTrainer에는 응답 부분에서만 손실을 계산하는 설정이 있습니다. 입력은 계속 문맥으로 사용합니다. 모델이 바람직한 응답의 다음 토큰을 얼마나 잘 예측하는지에 따라 학습할 가중치를 조정합니다.

학습 뒤에는 처음 보는 글로 질문을 만들어 봅니다. 정답이 노출되지 않았는지와 원문만으로 답할 수 있는지를 따로 확인합니다. 질문 끝에 물음표를 붙이는 데 성공해도 원문에 없는 내용을 물을 수 있습니다.
