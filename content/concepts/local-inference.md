---
{
  "id": "local-inference",
  "name": "로컬 추론",
  "aliases": [
    "Local Inference",
    "로컬추론",
    "온디바이스 추론",
    "On-device Inference"
  ],
  "tags": [
    "llama.cpp",
    "llama-cli",
    "GGUF",
    "오프라인",
    "메모리"
  ],
  "domains": [
    "ai"
  ],
  "definition": "로컬 추론은 사용 중인 기기에서 모델을 실행해 입력에 대한 예측이나 답을 계산하는 방식입니다.",
  "summary": "노트북에 모델 파일과 실행 프로그램을 미리 갖추면 네트워크가 끊긴 곳에서도 저장해 둔 설명서를 바탕으로 답을 만들 수 있습니다. 자료를 웹에서 가져오는 단계가 남아 있다면 그 부분은 따로 준비해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "api-and-open-weights"
    },
    {
      "type": "related",
      "id": "quantization"
    },
    {
      "type": "related",
      "id": "context-window"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "ggml-org/llama.cpp · tools/cli/README.md",
      "url": "https://github.com/ggml-org/llama.cpp/blob/master/tools/cli/README.md",
      "checked": "2026-12-12",
      "scope": "master의 모델 경로 지정 옵션과 --offline의 네트워크 접근 제한"
    },
    {
      "title": "ggml-org/llama.cpp · tools/server/README.md",
      "url": "https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md",
      "checked": "2026-12-12",
      "scope": "master의 로컬 서버 주소와 GGUF 모델 경로, Memory-based unloading의 모델·문맥·계산 메모리 구분"
    },
    {
      "title": "Hugging Face Transformers · Cache strategies",
      "url": "https://huggingface.co/docs/transformers/en/kv_cache",
      "checked": "2026-12-12",
      "scope": "긴 문맥을 처리할 때 이전 계산 결과를 담는 캐시의 메모리 사용"
    },
    {
      "title": "Qwen · Qwen3.5-4B 모델 카드",
      "url": "https://huggingface.co/Qwen/Qwen3.5-4B",
      "checked": "2026-12-12",
      "scope": "기본 문맥 길이와 확장 조건, Benchmark Results, vLLM 실행 예제"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "노트북에 실행 프로그램과 모델은 준비했지만 매번 복습 설명서를 웹에서 받아 질문에 붙입니다. 인터넷이 끊기면 어느 부분이 막히고 어떻게 준비할까요? 짧은 자료는 처리되는데 긴 자료에서 메모리가 부족하면 무엇을 확인할까요?",
    "answer": "모델 계산은 노트북에서 할 수 있지만 웹에서 자료를 받는 단계가 막힙니다. 설명서도 미리 저장합니다. 긴 문맥의 계산 기록에 드는 메모리와 문맥 길이 설정을 확인하고, 필요한 근거를 남겨 입력을 줄여 봅니다."
  }
}
---

기차 안에서 복습 설명서를 읽고 질문에 답하는 앱을 떠올려 봅시다. 준비할 것은 설명서, 학습된 수치가 담긴 모델 파일, 그 파일을 읽어 계산할 수 있는 실행 프로그램입니다.

예를 들어 llama.cpp의 명령행 프로그램 llama-cli는 모델을 담는 파일 형식인 GGUF를 읽습니다. 내 기기에 있는 파일의 위치를 지정하고 오프라인 옵션을 쓰면 이 프로그램의 네트워크 접근을 막을 수 있습니다.

앱이 저장된 설명서와 질문을 함께 넘기면 노트북에서 답을 생성합니다. 반대로 앱이 질문할 때마다 웹에서 설명서를 내려받는다면 인터넷이 끊긴 순간 자료를 가져올 수 없습니다. 모델이 질문만으로 답을 만들더라도 그 설명서를 읽었다고 볼 수 없습니다.

파일이 디스크에 들어가도 긴 문서에서 메모리가 부족해질 수 있습니다. 실행 중에는 가중치 외에 앞에서 계산한 내용을 재사용하려고 보관하는 공간도 필요합니다. Qwen3.5-4B의 모델 카드도 메모리가 부족하면 문맥 창 설정을 줄이는 방법을 안내합니다.

설정과 입력을 줄일 때는 답에 필요한 문장이 남는지 살핍니다. 중복 저장을 막는 조건을 잘라 냈다면 실행에 성공해도 재전송 여부를 판단할 근거를 잃습니다.
