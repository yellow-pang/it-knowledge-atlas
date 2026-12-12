---
{
  "id": "deepseek-v4-active",
  "name": "DeepSeek V4의 전체·활성 매개변수",
  "aliases": [
    "DeepSeek V4",
    "DeepSeek V4 Flash",
    "DeepSeek V4 Pro",
    "딥시크V4",
    "DeepSeek-V4-Flash",
    "DeepSeek-V4-Pro",
    "딥시크 V4"
  ],
  "tags": [
    "2026 기술 실습",
    "모델 카드 실습"
  ],
  "domains": [
    "ai"
  ],
  "definition": "전문가 혼합 모델은 갖고 있는 전체 매개변수 수와 한 토큰을 처리할 때 활성화하는 매개변수 수를 구분해 표시합니다.",
  "summary": "DeepSeek V4 Flash의 13B는 토큰마다 쓰는 규모입니다. 서로 다른 토큰이 다른 전문가를 고를 수 있어 전체 가중치를 담을 공간은 별도로 계산해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "mixture-of-experts"
    },
    {
      "type": "related",
      "id": "quantization"
    },
    {
      "type": "related",
      "id": "kv-cache"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "DeepSeek · DeepSeek-V4-Flash",
      "url": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash",
      "checked": "2026-12-12",
      "scope": "프리뷰 소개와 모델 표의 Flash 284B·13B, Pro 1.6T·49B, 양쪽 1M 문맥 지원"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "각 매개변수를 1바이트로 가정하면 100GB 기기 하나에 V4 Flash의 전체 가중치를 올릴 수 있을까요? 13B는 무엇을 뜻하나요?",
    "answer": "전체 284B에 약 284GB가 필요해 들어가지 않습니다. 13B는 토큰당 활성화하는 수입니다. 실제 판단에는 파일 형식과 실행에 필요한 추가 공간도 확인합니다."
  },
  "comparisonTable": {
    "caption": "DeepSeek V4 프리뷰 모델 카드",
    "columns": [
      "항목",
      "Flash",
      "Pro"
    ],
    "rows": [
      [
        "전체",
        "284B",
        "1.6T"
      ],
      [
        "토큰당 활성",
        "13B",
        "49B"
      ],
      [
        "문맥 길이",
        "1M",
        "1M"
      ]
    ]
  }
}
---

모델 카드에서 B는 십억, T는 조를 뜻합니다. DeepSeek가 공개한 V4 프리뷰 기준으로 Flash는 총 284B 중 13B, Pro는 총 1.6T 중 49B를 토큰당 활성화합니다. 둘 다 문맥 길이를 100만 토큰으로 제시합니다.

두 요청이 서로 다른 전문가를 쓸 수 있습니다. 다음 요청에 필요한 전문가까지 한 기기에 모두 올려 둔다는 가정에서는 자주 쓰지 않는 전문가의 가중치도 자리를 차지합니다.

계산을 위해 모든 매개변수를 정확히 1바이트로 저장한다고 가정합시다. Flash의 전체 가중치만 약 284GB입니다. 활성 수로 계산한 13GB와 큰 차이가 납니다. 여기서 GB는 10억 바이트입니다.

실제 파일은 자료형과 부가 정보에 따라 달라집니다. 실행할 때는 문맥을 보관하는 캐시와 작업 공간도 필요합니다. 여러 기기에 나눠 두거나 일부만 올리는 구성은 따로 계산하세요.
