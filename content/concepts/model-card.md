---
{
  "id": "model-card",
  "name": "모델 카드 읽기",
  "aliases": [
    "Model Card",
    "모델 카드",
    "모델카드",
    "모델 명세"
  ],
  "tags": [
    "모델 ID",
    "리비전",
    "GPT-6.3 Astra",
    "Claude Opus 5.5",
    "Gemini 4 Carbon",
    "Qwen3.5-4B"
  ],
  "domains": [
    "ai"
  ],
  "definition": "모델 카드는 특정 모델의 용도, 평가 조건과 한계를 설명해 사용자가 자신의 작업에 맞는지 판단하도록 돕는 문서입니다.",
  "summary": "긴 복습 설명서를 읽히려면 모델 이름과 문맥 창의 크기만으로는 부족합니다. 입력과 출력에 어떤 제한이 있는지, 필요한 기능이 어느 버전에서 제공되는지 모델 카드와 API 명세를 함께 살핍니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "api-and-open-weights"
    },
    {
      "type": "prerequisite",
      "id": "context-window"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Hugging Face Hub · Model Cards",
      "url": "https://huggingface.co/docs/hub/model-cards",
      "checked": "2026-12-12",
      "scope": "모델의 용도와 한계, 평가 결과, 라이선스 정보"
    },
    {
      "title": "OpenAI API · GPT-6.3 Astra",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
      "checked": "2026-12-12",
      "scope": "모델 ID, 문맥 창과 별도 입출력 한도, 스트리밍과 함수 호출 지원"
    },
    {
      "title": "Claude Platform · Claude Opus 5.5",
      "url": "https://platform.claude.com/docs/en/models/opus-5-5/overview",
      "checked": "2026-12-12",
      "scope": "Specifications에서 Claude API ID, 문맥 창, 일반 출력과 별도 베타 옵션의 한도 구분"
    },
    {
      "title": "Google AI Studio · Gemini 4 Carbon",
      "url": "https://aistudio.google.com/docs/models/gemini-4-carbon",
      "checked": "2026-12-12",
      "scope": "Model code와 Versions의 안정 버전 표시, 입출력을 합산하는 Token limits, 함수 호출 지원"
    },
    {
      "title": "Qwen · Qwen3.5-4B 모델 카드",
      "url": "https://huggingface.co/Qwen/Qwen3.5-4B",
      "checked": "2026-12-12",
      "scope": "기본 문맥 길이와 확장 조건, Benchmark Results, vLLM 실행 예제"
    },
    {
      "title": "Qwen · Qwen3.5-4B 파일 목록",
      "url": "https://huggingface.co/Qwen/Qwen3.5-4B/tree/851bf6e806efd8d0a36b00ddf55e13ccb7b8cd0a",
      "checked": "2026-12-12",
      "scope": "확인 시점의 main 리비전 851bf6e, 두 개의 safetensors 가중치 파일과 설정 파일"
    },
    {
      "title": "Hugging Face Hub · Download files",
      "url": "https://huggingface.co/docs/huggingface_hub/en/guides/download",
      "checked": "2026-12-12",
      "scope": "revision에 전체 커밋 해시를 지정해 특정 버전 내려받기"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "모델 명세에 문맥 창 1,050,000토큰, 입력 최대 922,000토큰, 출력 최대 128,000토큰이라고 적혀 있습니다. 입력 930,000토큰과 출력 20,000토큰을 요청할 수 있을까요? 나중에 같은 사양을 찾으려면 무엇을 남길까요?",
    "answer": "합계는 950,000이지만 입력이 한도를 8,000토큰 넘습니다. 입력을 적어도 8,000토큰 줄여야 합니다. 제공사와 모델 ID, 확인한 날짜와 문서, 적용한 버전과 옵션을 함께 남깁니다."
  },
  "comparisonTable": {
    "caption": "2026년 12월 12일 확인한 문서의 토큰 한도",
    "columns": [
      "모델",
      "문서에 적힌 조건"
    ],
    "rows": [
      [
        "GPT-6.3 Astra",
        "입력 최대 922,000, 출력 최대 128,000"
      ],
      [
        "Claude Opus 5.5",
        "일반 출력 최대 128K"
      ],
      [
        "Gemini 4 Carbon",
        "입력과 출력 합계 1,048,576, 기본 동기 요청 출력 최대 65,536"
      ],
      [
        "Qwen3.5-4B",
        "기본 문맥 길이 262,144"
      ]
    ]
  }
}
---

같은 복습 API 설명서를 네 모델에 읽힌다고 가정합니다. 우선 2026년 12월 12일에 확인한 모델별 문서에서 한도의 뜻을 비교해 봅시다. 같은 글도 모델마다 토큰 수가 다를 수 있으므로 각 모델 기준으로 셉니다.

GPT-6.3 Astra에서 전체 입력이 930,000토큰이고 출력으로 20,000토큰을 요청하면 합계는 950,000입니다. 문맥 창 1,050,000보다 작지만 별도 입력 한도 922,000을 넘습니다. 모델 ID인 gpt-6.3-astra와 함께 이 제한도 기록합니다.

Claude Opus 5.5의 Claude API ID는 claude-opus-5-5입니다. 일반 출력 한도와 여러 요청을 모아 처리하는 일괄 작업용 베타 옵션의 한도가 다릅니다. 베타는 시험 제공 단계의 기능이므로 어떤 옵션을 썼는지 구별합니다.

Gemini 4 Carbon 문서에서 gemini-4-carbon은 안정 버전으로 표시되어 있고 한도는 입력과 출력을 합산합니다. 요청을 보낸 뒤 바로 결과를 기다리는 기본 동기 방식은 출력에 별도로 65,536토큰의 상한이 있습니다. Qwen3.5-4B 카드에서는 기본 문맥 길이와 설정을 바꿔 확장했을 때의 길이를 구분합니다.

가중치도 갱신될 수 있습니다. Qwen 저장소에서 확인한 버전 번호인 리비전은 851bf6e로 시작합니다. 재현할 때는 전체 리비전과 파일명을 기록합니다. 문서의 사양을 확인한 뒤에는 주어진 근거로 답하는지 별도로 평가해야 합니다.
