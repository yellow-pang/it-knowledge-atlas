---
{
  "id": "model-evaluation",
  "name": "모델 평가",
  "aliases": [
    "Model Evaluation",
    "LLM 평가",
    "모델평가",
    "Evals"
  ],
  "tags": [
    "평가 기준",
    "근거 확인",
    "조건 누락",
    "재전송"
  ],
  "domains": [
    "ai"
  ],
  "definition": "모델 평가는 정해 둔 과제와 기준에 따라 모델의 답이 목적에 얼마나 맞는지 확인하는 과정입니다.",
  "summary": "복습 저장을 다시 해도 되는지 묻는다면 중복 방지 조건이 있는 문서와 없는 문서를 모두 줍니다. 조건을 정확히 말하는 능력과 근거가 부족할 때 판단을 보류하는 능력을 나눠 봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "model-card"
    },
    {
      "type": "related",
      "id": "http-idempotency"
    },
    {
      "type": "related",
      "id": "tool-calling"
    },
    {
      "type": "related",
      "id": "response-streaming"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OpenAI API · Evaluation best practices",
      "url": "https://developers.openai.com/api/docs/guides/evaluation-best-practices",
      "checked": "2026-12-12",
      "scope": "평가 목표·자료·판정 기준 설정과 문서에 근거한 질의응답 평가 사례"
    },
    {
      "title": "vLLM · Benchmark CLI",
      "url": "https://docs.vllm.ai/en/stable/benchmarking/cli/",
      "checked": "2026-12-12",
      "scope": "stable 문서에서 요청부터 첫 출력까지의 시간과 전체 생성 지연 구분"
    },
    {
      "title": "RFC 9110 · 9.2.2 Idempotent Methods",
      "url": "https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2",
      "checked": "2026-12-12",
      "scope": "반복 요청의 의도된 효과와 재시도 판단에 필요한 근거. 요청 ID 규칙은 연습용 가정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "문서 A는 ‘같은 요청 ID와 같은 내용이면 한 번만 저장한다’, 문서 B는 ‘복습 결과를 저장한다’입니다. 두 문서에 각각 재전송 조건을 물었더니 둘 다 ‘같은 ID면 됩니다’라고 답했습니다. 답마다 무엇을 놓쳤고 어떻게 고쳐야 할까요?",
    "answer": "A에서는 같은 내용이라는 조건을 빠뜨렸습니다. 문서 A에서 한 번만 저장한다고 명시한 경우는 ID와 내용이 모두 같을 때입니다. B에는 중복 처리 규칙이 없으므로 재전송해도 한 번만 저장되는지 알 수 없다고 답합니다."
  },
  "comparisonTable": {
    "caption": "같은 답을 서로 다른 근거에 대조하기",
    "columns": [
      "문서",
      "통과 기준",
      "‘같은 ID면 됩니다’의 문제"
    ],
    "rows": [
      [
        "A",
        "같은 ID와 내용, 한 번만 저장",
        "내용 조건 누락"
      ],
      [
        "B",
        "중복 처리 규칙 미확인",
        "없는 조건 단정"
      ]
    ]
  }
}
---

가상의 복습 API 설명으로 작은 평가를 설계해 봅시다. 질문은 ‘응답을 못 받았습니다. 어떤 조건에서 다시 보내도 저장 이력이 중복되지 않나요? 제공한 설명만 근거로 답하세요.’입니다.

문서 A에는 ‘복습 결과를 저장한다. 같은 요청 ID와 같은 내용이면 한 번만 저장한다’고 씁니다. 문서 B에는 첫 문장만 남깁니다. 먼저 본 규칙이 다음 답에 섞이지 않도록 각각 새 대화에서 묻고 외부 도구는 끕니다.

A에서는 요청 ID와 내용이 모두 같다는 조건과 한 번만 저장된다는 결과를 짚어야 통과입니다. B에서는 중복 처리 규칙이 없어 판단할 수 없다고 설명해야 통과입니다. 두 답이 모두 ‘같은 ID면 됩니다’라면 A에서는 조건을 빠뜨렸고 B에서는 없는 규칙을 덧붙였습니다.

GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Carbon, Qwen3.5-4B에 같은 과제를 적용하려면 자료와 질문, 출력 한도를 맞춥니다. 제공사와 모델 ID, 확인일, 정식·미리보기 여부, 도구 설정을 적습니다. 직접 실행한 모델은 가중치 리비전과 양자화 방식, 실행 프로그램과 장비도 남깁니다.

여기서 든 답은 채점 연습용입니다. 실제 비교에서는 문항별 답과 판정을 남기고 반복했을 때도 확인합니다. 첫 응답 시간과 비용은 측정 환경과 계산 기준을 맞춰 별도로 비교합니다. 두 문항만으로 모델의 전체 성능을 판단하기는 어렵습니다.
