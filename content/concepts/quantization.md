---
{
  "id": "quantization",
  "name": "양자화",
  "aliases": [
    "Quantization",
    "모델 양자화",
    "가중치 양자화",
    "저비트 양자화"
  ],
  "tags": [
    "반올림 오차",
    "4비트",
    "메모리",
    "llama-quantize"
  ],
  "domains": [
    "ai"
  ],
  "definition": "모델 양자화는 가중치 같은 수치를 더 적은 종류의 값으로 근사해 저장하거나 계산하는 방법입니다.",
  "summary": "값 하나에 쓰는 비트 수를 줄이면 같은 개수의 가중치를 더 작은 공간에 담을 수 있습니다. 가까운 두 수가 같은 값으로 바뀔 수 있어 용량과 함께 답의 변화도 살핍니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "training-and-inference"
    },
    {
      "type": "related",
      "id": "api-and-open-weights"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Hugging Face Transformers · Quantization concepts",
      "url": "https://huggingface.co/docs/transformers/quantization/concept_guide",
      "checked": "2026-12-12",
      "scope": "낮은 비트 수로 표현 가능한 값의 개수, 간격에 따른 반올림과 복원 오차"
    },
    {
      "title": "ggml-org/llama.cpp · tools/quantize/README.md",
      "url": "https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md",
      "checked": "2026-12-12",
      "scope": "master의 llama-quantize와 Q4_K_M 예제, 부분별 자료형 선택과 전체 크기의 차이"
    },
    {
      "title": "ggml-org/llama.cpp · tools/server/README.md",
      "url": "https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md",
      "checked": "2026-12-12",
      "scope": "master의 로컬 서버 주소와 GGUF 모델 경로, Memory-based unloading의 모델·문맥·계산 메모리 구분"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "0부터 1.5까지 0.1 간격인 16개 값 중 가장 가까운 값으로 0.31과 0.34를 바꿉니다. 각각 얼마가 될까요? 가중치 8개의 저장 공간을 16비트씩에서 4비트씩으로 줄이면 값 자체는 몇 비트가 되고 무엇을 더 확인해야 할까요?",
    "answer": "둘 다 0.3이 되어 원래 차이가 사라집니다. 값 8개는 128비트에서 32비트로 줄어듭니다. 실제 파일의 부가 정보와 실행 중 메모리, 같은 과제에서 답의 품질이 달라지는지 확인합니다."
  }
}
---

비트 하나로 0과 1 두 가지를 표시합니다. 네 비트면 2 × 2 × 2 × 2 = 16가지입니다. 간단한 예로 이 16가지에 0, 0.1, 0.2부터 1.5까지의 값을 순서대로 배정합니다.

가중치 0.31은 0.3과 0.01만큼, 0.4와 0.09만큼 떨어져 있으므로 더 가까운 0.3으로 바꿉니다. 0.34도 0.3에 더 가깝습니다. 둘 다 같은 번호로 저장되어 나중에 읽어도 원래 두 수의 차이를 되살릴 수 없습니다.

모두 16비트로 저장했던 값 8개는 8 × 16 = 128비트를 차지합니다. 각 값을 4비트 번호로 바꾸면 8 × 4 = 32비트입니다. 이 계산에서는 번호에 대응하는 값의 간격 같은 부가 정보를 제외했습니다.

llama.cpp의 변환 도구 llama-quantize에는 Q4_K_M 같은 방식이 있습니다. 실제 모델은 부분마다 다른 정밀도로 저장할 수 있고, 실행 중에는 계산을 위한 공간도 필요합니다. 위 예의 비율로 파일 크기나 총 메모리를 단정하기 어렵습니다.

복습 안내 모델이라면 양자화 전후에 같은 질문과 자료를 주고 ‘같은 요청 ID’라는 조건을 답에서 빠뜨리지 않는지도 확인합니다.
