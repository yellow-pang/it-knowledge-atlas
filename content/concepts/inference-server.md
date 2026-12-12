---
{
  "id": "inference-server",
  "name": "추론 서버",
  "aliases": [
    "Inference Server",
    "Model Serving",
    "추론서버",
    "모델 서빙"
  ],
  "tags": [
    "vLLM",
    "llama-server",
    "대화 서식",
    "Chat Template"
  ],
  "domains": [
    "ai"
  ],
  "definition": "추론 서버는 다른 프로그램의 요청을 받아 모델에 맞게 입력을 준비하고 추론 결과를 돌려주는 프로그램입니다.",
  "summary": "학습 앱은 질문을 보내고 추론 서버는 지정한 모델로 답을 계산합니다. 앱과 서버가 같은 컴퓨터에 있어도 역할은 나뉩니다. 대화 요청을 받으려면 질문과 이전 답을 모델에 맞게 구분할 방법도 필요합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "api-and-open-weights"
    },
    {
      "type": "prerequisite",
      "id": "client-server"
    },
    {
      "type": "related",
      "id": "local-inference"
    },
    {
      "type": "related",
      "id": "tokenization"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "vLLM · Online Serving",
      "url": "https://docs.vllm.ai/en/stable/serving/online_serving/",
      "checked": "2026-12-12",
      "scope": "stable 문서의 Chat Completions API 경로, Chat Template 절의 역할별 입력 변환과 서식 미지정 오류"
    },
    {
      "title": "Qwen · Qwen3.5-4B 모델 카드",
      "url": "https://huggingface.co/Qwen/Qwen3.5-4B",
      "checked": "2026-12-12",
      "scope": "기본 문맥 길이와 확장 조건, Benchmark Results, vLLM 실행 예제"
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
    "question": "앱이 vLLM 서버에 대화 요청을 보냅니다. 모델은 준비됐지만 모델 설정에도 서버 실행 옵션에도 대화 서식이 없습니다. 서버는 이 요청을 처리할 수 있을까요? 서식이 하는 일과 확인할 설정을 말해 보세요.",
    "answer": "vLLM은 필요한 대화 서식이 없으면 대화 요청을 오류로 처리합니다. 서식은 역할과 메시지를 모델이 읽는 순서와 표시로 바꿉니다. 모델의 토큰화 설정을 확인하고 필요하면 서버에 해당 모델용 서식을 지정합니다."
  }
}
---

노트북에서 학습 앱과 추론 서버를 함께 실행한다고 가정합니다. 앱은 질문을 받아 화면에 보여 주고, 서버는 요청을 받을 주소에서 기다리다가 입력을 모델에 전달합니다. 서버가 있다는 이유만으로 외부 컴퓨터에서 계산하는 것은 아닙니다.

Qwen3.5-4B의 실행 예시에서 vLLM은 서버를 구동하는 소프트웨어이고 Qwen3.5-4B는 불러오는 모델입니다. 앱은 서버의 /v1/chat/completions라는 경로에 모델 이름과 대화 내용을 보냅니다.

예를 들어 이전 답은 ‘저장 요청을 보냈습니다’이고 새 질문은 ‘한 번 더 보내도 되나요?’입니다. 누가 한 말인지 구별하려면 이전 답에는 도우미, 새 질문에는 사용자라는 역할을 붙입니다.

역할과 내용을 해당 모델이 학습한 순서와 구분 표시로 바꾸는 규칙을 대화 서식이라고 합니다. vLLM은 이 서식을 적용해 대화 입력을 준비합니다. 모델의 토큰화 설정에 서식이 없다면 서버를 실행할 때 별도로 지정할 수 있습니다.

두 곳 모두 서식이 없으면 이 대화 요청은 오류가 납니다. 서버에 접속이 되는지, 대화 입력을 처리할 수 있는지, 생성한 답이 정확한지는 각각 확인할 문제입니다.
