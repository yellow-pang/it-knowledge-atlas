---
{
  "id": "api-and-open-weights",
  "name": "API 모델과 공개 가중치",
  "aliases": [
    "Model API",
    "API 모델",
    "Open Weights",
    "공개가중치",
    "오픈 웨이트"
  ],
  "tags": [
    "모델 배포",
    "라이선스",
    "Qwen3.5-4B",
    "가중치 파일"
  ],
  "domains": [
    "ai"
  ],
  "definition": "모델 API는 프로그램이 추론을 요청하고 결과를 받는 약속이고, 공개 가중치는 학습으로 정해진 수치를 파일로 받아 쓸 수 있게 배포한 것입니다.",
  "summary": "제공사의 서버에 질문을 보내 답만 받을 수도 있고, 가중치를 내려받아 직접 계산할 수도 있습니다. 직접 실행한 모델에 API를 붙이면 두 방식을 함께 씁니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "language-model"
    },
    {
      "type": "related",
      "id": "client-server"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OpenAI API · GPT-6.3 Astra",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
      "checked": "2026-12-12",
      "scope": "모델 ID, 문맥 창과 별도 입출력 한도, 스트리밍과 함수 호출 지원"
    },
    {
      "title": "Qwen · Qwen3.5-4B 파일 목록",
      "url": "https://huggingface.co/Qwen/Qwen3.5-4B/tree/851bf6e806efd8d0a36b00ddf55e13ccb7b8cd0a",
      "checked": "2026-12-12",
      "scope": "확인 시점의 main 리비전 851bf6e, 두 개의 safetensors 가중치 파일과 설정 파일"
    },
    {
      "title": "Qwen · Qwen3.5-4B LICENSE",
      "url": "https://huggingface.co/Qwen/Qwen3.5-4B/blob/main/LICENSE",
      "checked": "2026-12-12",
      "scope": "해당 저장소의 Apache License 2.0 표시와 본문"
    },
    {
      "title": "Qwen · Qwen3.5-4B 모델 카드",
      "url": "https://huggingface.co/Qwen/Qwen3.5-4B",
      "checked": "2026-12-12",
      "scope": "기본 문맥 길이와 확장 조건, Benchmark Results, vLLM 실행 예제"
    },
    {
      "title": "vLLM · Online Serving",
      "url": "https://docs.vllm.ai/en/stable/serving/online_serving/",
      "checked": "2026-12-12",
      "scope": "stable 문서의 Chat Completions API 경로, Chat Template 절의 역할별 입력 변환과 서식 미지정 오류"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "공개된 Qwen3.5-4B 가중치를 내려받아 내 컴퓨터에서 vLLM으로 실행하고, 같은 컴퓨터의 학습 앱이 API로 질문을 보냅니다. 가중치를 누가 보관하고 추론은 어디서 하나요? API를 쓴다는 사실만으로 가중치 공개 여부를 알 수 있을까요?",
    "answer": "직접 내려받은 가중치를 내 컴퓨터에 두고 그곳의 vLLM 서버에서 추론합니다. API는 요청과 응답 방식을 정합니다. 파일 공개 여부와 사용 조건은 배포처에서 따로 확인합니다."
  },
  "comparisonTable": {
    "caption": "같은 질문을 API로 보내는 두 가지 구성",
    "columns": [
      "확인할 점",
      "제공사 서버 호출",
      "내 컴퓨터의 vLLM 호출"
    ],
    "rows": [
      [
        "추론하는 곳",
        "제공사 서버",
        "내 컴퓨터"
      ],
      [
        "직접 준비할 가중치",
        "없음",
        "해당 모델 파일"
      ],
      [
        "실행 장비 관리",
        "제공사",
        "사용자"
      ]
    ]
  }
}
---

‘복습 저장 요청을 한 번 더 보내도 될까?’라는 질문을 학습 앱에서 모델에 보낸다고 합시다. API는 다른 프로그램의 기능을 쓰기 위해 무엇을 어떤 형식으로 주고받을지 정한 약속입니다.

예를 들어 앱이 OpenAI의 서버에 모델 ID인 gpt-6.3-astra와 질문을 보냅니다. 서버가 모델을 실행하고 결과를 돌려주므로 앱은 가중치 파일을 갖고 있지 않아도 됩니다. 응답을 받았다는 사실만으로 그 모델의 가중치를 내려받을 수 있는지는 알 수 없습니다.

직접 실행하려면 어떻게 할까요? Qwen3.5-4B의 배포 저장소에는 학습된 수치가 든 파일과 설정이 공개되어 있습니다. 사용 조건을 적은 라이선스는 Apache 2.0입니다. 다른 모델도 같은 조건인지는 각 배포처에서 확인합니다.

내 컴퓨터에서 추론 프로그램 vLLM으로 이 파일을 읽어 서버를 띄울 수 있습니다. 학습 앱은 이 서버에도 API로 질문을 보낼 수 있습니다. 질문이 어디로 가는지 알고 싶다면 앱이 접속하는 서버 주소와 그 서버가 어디에서 모델을 실행하는지 확인합니다.
