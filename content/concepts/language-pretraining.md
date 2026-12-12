---
{
  "id": "language-pretraining",
  "name": "언어 모델 사전학습",
  "aliases": [
    "Pretraining",
    "Pre-training",
    "사전 학습",
    "자기지도 학습"
  ],
  "tags": [
    "다음 토큰 예측",
    "기반 모델"
  ],
  "domains": [
    "ai"
  ],
  "definition": "언어 모델 사전학습은 여러 과제의 출발점으로 쓸 수 있도록 많은 텍스트에서 언어의 패턴을 먼저 익히는 과정입니다.",
  "summary": "글이 한 편만 있어도 앞부분을 입력으로, 바로 뒤의 토큰을 예측 대상으로 삼는 연습을 만들 수 있습니다. 사람이 각 문장마다 문답 쌍을 작성하지 않아도 학습 신호가 생깁니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "next-token-probability"
    },
    {
      "type": "related",
      "id": "transformer"
    },
    {
      "type": "related",
      "id": "training-and-inference"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Hugging Face LLM Course · How do Transformers work?",
      "url": "https://huggingface.co/learn/llm-course/chapter1/4",
      "checked": "2026-12-12",
      "scope": "자기 지도 학습의 목표를 입력에서 얻는 방법, 사전학습과 미세 조정의 관계"
    },
    {
      "title": "Hugging Face TRL · SFT Trainer",
      "url": "https://huggingface.co/docs/trl/sft_trainer",
      "checked": "2026-12-12",
      "scope": "How it works에서 앞 토큰을 바탕으로 다음 토큰을 예측하는 훈련 방식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "토큰이 ‘오늘’, ‘책을’, ‘읽었다’ 순입니다. 시작과 끝을 표시하는 토큰은 없고, 하나 이상 앞선 토큰으로 바로 다음 토큰을 예측합니다. 어떤 두 쌍의 입력과 목표가 생기나요? 이 학습만으로 특정 도서관의 현재 재고를 알 수 있나요?",
    "answer": "‘오늘’에서 ‘책을’, ‘오늘 책을’에서 ‘읽었다’를 예측합니다. 글에 이어지는 표현을 익히는 과정이므로 특정 시점의 재고를 확인하려면 그때의 자료가 따로 필요합니다."
  }
}
---

문장을 ‘오늘’, ‘책을’, ‘읽었다’라는 세 토큰으로 나눴다고 가정합니다. 왼쪽에서 오른쪽으로 글을 생성하는 모델이 앞의 토큰만 보고 다음 토큰을 맞히게 합니다.

‘오늘’ 다음의 목표는 ‘책을’입니다. ‘오늘 책을’ 다음의 목표는 ‘읽었다’입니다. 원문에 이미 들어 있는 다음 토큰이 목표가 되므로 이런 방식을 자기 지도 학습이라고 합니다.

모델이 각 위치에서 낸 확률을 실제 다음 토큰과 비교해 가중치를 조정합니다. 많은 글에서 이 과정을 반복하면 새로운 문장을 이어 쓰거나 특정 과제를 더 학습할 때 쓸 수 있는 기반이 생깁니다.

그렇다고 질문마다 원하는 형식으로 대답하거나 최신 정보를 알고 있다는 보장은 없습니다. 예를 들어 오늘 책을 빌릴 수 있는지 묻는다면 현재 대출 자료를 확인해야 합니다. 답변 양식을 익히게 하려면 그에 맞는 예시로 추가 학습할 수도 있습니다.
