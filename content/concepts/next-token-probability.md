---
{
  "id": "next-token-probability",
  "name": "다음 토큰의 확률",
  "aliases": [
    "Next Token Probability",
    "다음토큰확률",
    "다음 토큰 예측"
  ],
  "tags": [
    "조건부 확률",
    "탐욕적 선택",
    "샘플링"
  ],
  "domains": [
    "ai"
  ],
  "definition": "다음 토큰의 확률은 언어 모델이 지금까지 주어진 글을 바탕으로 바로 다음 자리에 각 토큰이 올 가능성을 나타낸 값입니다.",
  "summary": "확률이 가장 높은 토큰을 고를 수도 있고, 후보별 확률에 따라 하나를 뽑을 수도 있습니다. 뽑은 토큰은 다음 예측의 단서가 되므로 첫 선택에 따라 이후 문장도 달라질 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "tokenization"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Hugging Face Transformers 4.49.0 · Text generation strategies",
      "url": "https://huggingface.co/docs/transformers/v4.49.0/en/generation_strategies",
      "checked": "2026-12-12",
      "scope": "Decoding strategies의 Greedy Search와 Multinomial sampling, 다음 토큰 확률에 따른 선택 방식"
    },
    {
      "title": "Hugging Face Transformers 4.49.0 · Causal language modeling",
      "url": "https://huggingface.co/docs/transformers/v4.49.0/en/tasks/language_modeling",
      "checked": "2026-12-12",
      "scope": "앞에 나온 토큰을 바탕으로 이어질 토큰을 예측하는 방식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "‘책을’ 뒤의 후보가 ‘빌려’ 60%, ‘읽어’ 30%, ‘펼쳐’ 10%뿐입니다. 가장 높은 확률을 고르면 무엇이 나오나요? 이 확률 그대로 한 번 뽑을 때 다른 두 후보 중 하나가 나올 확률과, ‘읽어’가 뽑힌 뒤 다음 예측에 쓸 문맥을 말해 보세요.",
    "answer": "최댓값을 고르면 ‘빌려’입니다. 확률대로 뽑으면 ‘읽어’ 또는 ‘펼쳐’가 나올 확률은 30% + 10% = 40%입니다. ‘읽어’를 뽑았다면 ‘책을 읽어’를 바탕으로 다음 확률을 구합니다."
  }
}
---

가상의 모델에 ‘책을’이라고 입력합니다. 다음 자리에는 세 토큰만 올 수 있고, 공백은 각 후보에 포함된다고 합시다. 모델이 매긴 확률은 ‘빌려’ 60%, ‘읽어’ 30%, ‘펼쳐’ 10%입니다. 한 자리에 하나만 고르므로 전체 후보의 확률을 더하면 100%입니다.

매번 그 자리에서 확률이 가장 높은 토큰을 고르는 방법을 탐욕적 선택이라고 합니다. 이번에는 60%인 ‘빌려’를 고릅니다. 이때 60%는 모델이 후보에 매긴 값입니다. 이 선택 규칙을 쓰면 같은 세 값에서 늘 ‘빌려’를 고릅니다.

확률에 맞춰 무작위로 뽑는 방법을 샘플링이라고 합니다. 공 100개 중 60개에 ‘빌려’, 30개에 ‘읽어’, 10개에 ‘펼쳐’를 적고 골고루 섞어 하나를 뽑는 것과 같습니다. ‘빌려’ 이외의 공은 40개이므로 뽑힐 확률은 40%입니다.

‘읽어’가 뽑혔다면 이제 ‘책을 읽어’에 이어질 토큰을 예측합니다. 앞서 계산한 60%는 ‘책을’ 바로 뒤 한 자리에 대한 값입니다. 새 자리에서는 ‘봤다’처럼 다른 후보가 높은 확률을 얻을 수 있습니다.
