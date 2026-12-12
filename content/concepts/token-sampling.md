---
{
  "id": "token-sampling",
  "name": "토큰 샘플링",
  "aliases": [
    "Token Sampling",
    "Top-k Sampling",
    "Top-p Sampling",
    "핵 샘플링",
    "Nucleus Sampling"
  ],
  "tags": [
    "확률 분포",
    "디코딩",
    "생성 후보"
  ],
  "domains": [
    "ai"
  ],
  "definition": "토큰 샘플링은 모델이 예측한 확률을 바탕으로 다음에 쓸 토큰 하나를 무작위로 뽑는 방법입니다.",
  "summary": "확률이 가장 높은 후보만 고르면 같은 조건에서 선택의 폭이 좁아집니다. 샘플링할 때는 후보 수를 정하거나 확률 합이 기준에 닿을 때까지 후보를 모아 선택 범위를 조절할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "next-token-probability"
    },
    {
      "type": "related",
      "id": "prompt-engineering"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Hugging Face Transformers · Generation strategies",
      "url": "https://huggingface.co/docs/transformers/en/generation_strategies",
      "checked": "2026-12-12",
      "scope": "Greedy search, Sampling, Beam search 절의 다음 토큰 선택과 후보 유지 방식"
    },
    {
      "title": "Hugging Face Transformers · Generation",
      "url": "https://huggingface.co/docs/transformers/en/main_classes/text_generation",
      "checked": "2026-12-12",
      "scope": "GenerationConfig의 top_k, top_p, num_beams, length_penalty 옵션"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "다음 토큰 A, B, C, D의 확률은 차례로 0.50, 0.25, 0.15, 0.10입니다. 다른 제한 없이 각각 상위 2개 방식과 누적 확률 0.8 방식만 쓸 때 어떤 후보가 남나요? C가 선택될 수 있는 쪽은 어디인가요?",
    "answer": "상위 2개는 A와 B입니다. 누적 확률은 둘을 더해도 0.75이므로 C까지 더해 0.90이 됩니다. C는 누적 확률 방식에서만 뽑힐 수 있습니다."
  },
  "comparisonTable": {
    "caption": "네 후보의 확률이 60%, 20%, 15%, 5%일 때",
    "columns": [
      "선택 규칙",
      "남는 후보",
      "원래 확률의 합"
    ],
    "rows": [
      [
        "상위 2개",
        "1·2위",
        "80%"
      ],
      [
        "누적 기준 0.9",
        "1·2·3위",
        "95%"
      ]
    ]
  }
}
---

제목 첫머리에 쓸 토큰 네 개의 확률이 각각 60%, 20%, 15%, 5%라고 해 봅시다. 가장 큰 값만 택하는 탐욕적 선택이라면 첫 번째 토큰을 씁니다. 샘플링에서는 두 번째 토큰도 뽑힐 수 있습니다.

상위 k개 방식은 확률이 높은 순서대로 후보를 k개 남깁니다. 두 개만 남기면 확률 합은 80%입니다. 이 안에서 다시 비율을 계산하면 첫 번째가 60÷80으로 75%, 두 번째가 20÷80으로 25%입니다.

누적 확률 방식은 위에서부터 확률을 더해 기준 p에 처음 도달하거나 이를 넘을 때까지 모읍니다. p가 0.9라면 두 개로는 모자라므로 세 번째까지 넣어 95%를 채웁니다.

이번에는 한 토큰에 확률이 92% 몰렸다고 합시다. 같은 기준 0.9로도 후보가 한 개만 남습니다. 샘플링을 켰다고 해서 같은 입력에 매번 다른 결과가 나오는 것은 아닙니다.
