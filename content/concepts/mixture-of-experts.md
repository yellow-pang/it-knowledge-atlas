---
{
  "id": "mixture-of-experts",
  "name": "전문가 혼합 모델",
  "aliases": [
    "Mixture of Experts",
    "MoE",
    "전문가 혼합"
  ],
  "tags": [
    "라우터",
    "Qwen3.5-35B-A3B",
    "활성 매개변수"
  ],
  "domains": [
    "ai"
  ],
  "definition": "전문가 혼합 모델은 여러 작은 신경망을 두고 입력에 따라 어느 신경망의 계산 결과를 얼마나 반영할지 결정하는 모델입니다.",
  "summary": "토큰마다 일부 신경망을 선택해 계산하면 모델의 전체 크기와 한 번의 계산에 쓰는 크기가 달라집니다. 모델을 통째로 메모리에 올릴 때는 이번 토큰이 선택하지 않은 신경망의 가중치도 담아야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "neural-network"
    },
    {
      "type": "related",
      "id": "transformer"
    },
    {
      "type": "related",
      "id": "local-inference"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Hugging Face · Mixture of Experts Explained",
      "url": "https://huggingface.co/blog/moe",
      "checked": "2026-12-12",
      "scope": "What is a Mixture of Experts? 절의 라우터, 전문가 선택과 전체 가중치 저장 비용"
    },
    {
      "title": "Qwen · Qwen3.5-35B-A3B",
      "url": "https://huggingface.co/Qwen/Qwen3.5-35B-A3B",
      "checked": "2026-12-12",
      "scope": "모델 카드의 전체·활성 매개변수 수와 Mixture Of Experts 항목의 선택·공유 전문가 수"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "모델 카드에 전체 매개변수 350억 개, 활성 매개변수 30억 개라고 적혀 있습니다. 모든 가중치를 하나의 장치에 한꺼번에 올리고 매개변수당 2바이트를 쓴다면 가중치만 몇 GB인가요? 1GB를 10억 바이트로 계산하고 두 수가 다른 이유도 설명해 보세요.",
    "answer": "전체 350억 개에 2바이트를 곱하므로 700억 바이트, 즉 70GB입니다. 토큰마다 일부 전문가만 선택해 계산하므로 활성 수는 더 작습니다. 활성 30억 개만으로 전체 저장 공간을 계산할 수 없습니다."
  }
}
---

문장 안의 각 토큰을 처리하는 층에 작은 신경망 네 개를 두었다고 합시다. 여기서 전문가란 각각의 신경망을 가리킵니다. 어느 분야의 지식이 어느 신경망에 담길지 사람이 미리 이름을 붙여 둘 필요는 없습니다.

입력에 따라 갈 곳을 정하는 장치를 라우터라고 합니다. 한 토큰에 대해 1번과 3번을 선택하고 각각 0.7과 0.3의 비중으로 두 결과를 합칠 수 있습니다. 다음 토큰에서는 2번과 4번이 필요할 수도 있습니다.

Qwen3.5-35B-A3B의 모델 카드에는 전체 매개변수 350억 개, 활성 매개변수 30억 개가 적혀 있습니다. 전문가 층에서는 라우터가 고르는 여덟 개와 공통으로 쓰는 한 개가 계산에 참여합니다.

가령 모든 매개변수를 2바이트씩 담는다면 전체 가중치만 약 70GB입니다. 토큰 하나를 계산할 때 쓰는 30억 개만 세어 6GB로 장비를 고르면 나머지 가중치를 함께 담지 못합니다. 실제 실행에는 입력 처리용 메모리도 필요합니다.
