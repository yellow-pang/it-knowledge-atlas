---
{
  "id": "response-streaming",
  "name": "스트리밍 응답",
  "aliases": [
    "Streaming Response",
    "응답 스트리밍",
    "스트리밍응답",
    "Response Streaming"
  ],
  "tags": [
    "SSE",
    "부분 응답",
    "완료 신호",
    "첫 출력 시간"
  ],
  "domains": [
    "ai"
  ],
  "definition": "스트리밍 응답은 서버가 결과를 만드는 동안 준비된 부분부터 차례로 보내는 방식입니다.",
  "summary": "긴 답이 끝나기 전에 첫 문장을 읽을 수 있습니다. 다만 뒤에 중요한 조건이 더 붙을 수 있으므로 앱은 내용이 도착한 상태와 응답이 끝난 상태를 구분해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "inference-server"
    },
    {
      "type": "related",
      "id": "http-message"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OpenAI API · Streaming API responses",
      "url": "https://developers.openai.com/api/docs/guides/streaming-responses",
      "checked": "2026-12-12",
      "scope": "Responses API에서 서버 전송 이벤트로 받는 본문 조각, 완료 및 오류 처리"
    },
    {
      "title": "vLLM · Benchmark CLI",
      "url": "https://docs.vllm.ai/en/stable/benchmarking/cli/",
      "checked": "2026-12-12",
      "scope": "stable 문서에서 요청부터 첫 출력까지의 시간과 전체 생성 지연 구분"
    },
    {
      "title": "OpenAI API · GPT-6.3 Astra",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
      "checked": "2026-12-12",
      "scope": "모델 ID, 문맥 창과 별도 입출력 한도, 스트리밍과 함수 호출 지원"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "요청 후 1초에 ‘다시 보내도 됩니다.’가 보이고 3초에 ‘단, 요청 ID와 내용이 같아야 합니다.’가 이어졌습니다. 4초에 완료 신호가 왔다면 첫 글과 완료까지 각각 얼마나 걸렸나요? 첫 문장 직후 연결이 끊겼다면 어떻게 표시할까요?",
    "answer": "첫 글까지 1초, 완료까지 4초입니다. 첫 문장만 받으면 뒤의 조건이 빠졌을 수 있습니다. 완료 신호를 확인하지 못했으므로 일부만 받은 답으로 표시합니다."
  },
  "comparisonTable": {
    "caption": "가상의 응답에서 시간이 지날 때마다 알 수 있는 것",
    "columns": [
      "요청 후",
      "받은 내용",
      "화면 상태"
    ],
    "rows": [
      [
        "1초",
        "첫 문장",
        "생성 중"
      ],
      [
        "3초",
        "추가 조건",
        "생성 중"
      ],
      [
        "4초",
        "완료 신호",
        "응답 완료"
      ]
    ]
  }
}
---

서버가 답 전체를 완성한 뒤 한꺼번에 보내면 사용자는 그때까지 읽을 수 없습니다. 스트리밍을 쓰면 앱이 먼저 받은 조각을 보여 주고 다음 조각이 도착할 때마다 뒤에 붙입니다.

예를 들어 OpenAI Responses API는 한 HTTP 응답에서 서버가 소식을 이어 보내는 서버 전송 이벤트(SSE)를 지원합니다. 이벤트는 새 글이 생겼는지, 응답이 끝났는지 같은 일을 알려 주는 메시지입니다.

가상의 화면에서 요청 후 1초에 ‘다시 보내도 됩니다.’가 보입니다. 3초에 ‘단, 요청 ID와 내용이 같아야 합니다.’가 이어집니다. 이런 글 조각은 response.output_text.delta라는 이벤트로 올 수 있습니다. 4초에 response.completed를 받으면 응답이 완료된 것입니다.

첫 문장 직후 연결이 끊기면 앱은 중요한 조건을 놓칩니다. 오류가 났거나 완료를 확인할 수 없다면 일부만 받았다고 표시해야 합니다. 완료된 문장도 실제 설명서와 맞는지는 따로 확인합니다.

첫 글을 읽기까지 걸린 1초와 완료까지 걸린 4초는 서로 다른 값입니다. 앞부분을 빨리 보여 줬다고 전체 생성 시간이 줄었다고 결론 내릴 수는 없습니다.
