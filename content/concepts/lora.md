---
{
  "id": "lora",
  "name": "LoRA와 저랭크 적응",
  "aliases": [
    "Low-Rank Adaptation",
    "로라",
    "LoRA",
    "저랭크 미세 조정"
  ],
  "tags": [
    "PEFT",
    "어댑터",
    "가중치 행렬"
  ],
  "domains": [
    "ai"
  ],
  "definition": "LoRA는 기존 가중치를 고정하고 두 작은 행렬의 곱으로 표현한 변화량을 학습해 모델을 새 과제에 맞추는 방법입니다.",
  "summary": "기존 가중치가 숫자 만 개로 된 표여도 바꿀 부분을 작은 두 표로 표현하면 학습할 숫자를 줄일 수 있습니다. 원래 모델을 읽고 계산하는 비용은 여전히 남습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "supervised-fine-tuning"
    },
    {
      "type": "related",
      "id": "quantization"
    },
    {
      "type": "related",
      "id": "neural-network"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Hu 외 · LoRA: Low-Rank Adaptation of Large Language Models",
      "url": "https://arxiv.org/abs/2106.09685",
      "checked": "2026-12-12",
      "scope": "사전학습 가중치 고정과 저랭크 행렬을 이용한 학습 매개변수 감소"
    },
    {
      "title": "Hugging Face PEFT · LoRA",
      "url": "https://huggingface.co/docs/peft/main/en/package_reference/lora",
      "checked": "2026-12-12",
      "scope": "LoRA와 LoRAConfig에서 낮은 차원 r과 조정할 대상 모듈"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "기존 가중치 행렬은 100행 100열입니다. 이 값들을 고정하고 100행 4열과 4행 100열 두 행렬만 학습합니다. 조정할 숫자는 몇 개이며 원래 행렬의 숫자 수에 비해 몇 퍼센트인가요? 전체 메모리도 그 비율로 줄어드나요?",
    "answer": "100 × 4 + 4 × 100 = 800개로 원래 만 개의 8%입니다. 기존 가중치와 중간 계산값도 필요하므로 전체 메모리가 8%가 된다고 볼 수 없습니다."
  }
}
---

가중치가 100행 100열인 숫자 표, 즉 행렬 한 개를 살펴봅시다. 모든 칸을 따로 조정하려면 만 개의 값을 학습합니다. 여기서는 다른 층과 편향은 계산에서 제외합니다.

LoRA는 원래 행렬을 그대로 두고 여기에 더할 변화량을 학습합니다. 변화량을 100행 4열짜리 행렬과 4행 100열짜리 행렬을 곱한 결과로 나타냅니다. 곱의 바깥쪽 크기는 원본과 같은 100행 100열이 됩니다.

안쪽 크기 4를 작게 잡아 변화량의 표현 범위를 제한합니다. 이를 저랭크라고 부르는 이유는 곱한 행렬의 독립적인 열이 최대 네 개이기 때문입니다. 대신 두 행렬의 400개씩, 총 800개만 학습하면 됩니다.

원래 모델까지 800개 값으로 바뀌는 것은 아닙니다. 또한 가능한 변화량을 제한했으므로 어떤 과제에서도 같은 품질을 보장하지 않습니다. 안쪽 크기를 달리한 후보들을 같은 검증 과제에 적용해 볼 수 있습니다.
