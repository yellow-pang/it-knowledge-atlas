---
{
  "id": "tool-calling",
  "name": "도구 호출",
  "aliases": [
    "Tool Calling",
    "Function Calling",
    "함수 호출",
    "도구호출"
  ],
  "tags": [
    "MCP",
    "외부 도구",
    "인수",
    "실행 결과"
  ],
  "domains": [
    "ai"
  ],
  "definition": "도구 호출은 모델이 필요한 작업과 입력값을 제시하고 실행 프로그램이 그 작업을 수행해 결과를 돌려주는 방식입니다.",
  "summary": "모델이 설명서 파일을 읽자고 요청하는 단계와 실제로 파일 내용을 받는 단계는 다릅니다. 파일을 읽지 못했다면 그 설명서에서 중복 저장 규칙을 확인했다고 말할 수 없습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "language-model"
    },
    {
      "type": "related",
      "id": "inference-server"
    },
    {
      "type": "related",
      "id": "http-idempotency"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OpenAI API · Function calling",
      "url": "https://developers.openai.com/api/docs/guides/function-calling",
      "checked": "2026-12-12",
      "scope": "Tool calling flow에서 사용자 정의 함수 선택, 앱의 실행과 결과 반환"
    },
    {
      "title": "Model Context Protocol · Tools",
      "url": "https://modelcontextprotocol.io/specification/2025-11-25/server/tools",
      "checked": "2026-12-12",
      "scope": "2025-11-25 규격의 도구 목록·호출, 입력 검사와 실행 오류"
    },
    {
      "title": "modelcontextprotocol/servers · Filesystem",
      "url": "https://github.com/modelcontextprotocol/servers/blob/main/src/filesystem/README.md",
      "checked": "2026-12-12",
      "scope": "main의 src/filesystem 문서에서 허용된 폴더와 read_text_file의 path 입력, 텍스트 반환"
    },
    {
      "title": "OpenAI API · GPT-6.3 Astra",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
      "checked": "2026-12-12",
      "scope": "모델 ID, 문맥 창과 별도 입출력 한도, 스트리밍과 함수 호출 지원"
    },
    {
      "title": "Google AI Studio · Gemini 4 Carbon",
      "url": "https://aistudio.google.com/docs/models/gemini-4-carbon",
      "checked": "2026-12-12",
      "scope": "Model code와 Versions의 안정 버전 표시, 입출력을 합산하는 Token limits, 함수 호출 지원"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "모델이 복습 설명서를 읽는 도구와 파일 경로를 제안했습니다. 실제로 파일 내용을 누가 어떻게 가져오나요? 도구가 파일을 찾지 못했다면 이 설명서만 근거로 재전송 가능 여부를 답할 수 있을까요?",
    "answer": "앱이 도구와 입력을 확인해 허용된 파일 읽기를 요청하고, 도구가 돌려준 내용이나 오류를 모델에 전달합니다. 파일을 못 찾았다면 규칙을 확인할 수 없으므로 재전송 가능 여부를 단정할 수 없습니다."
  }
}
---

‘복습 저장 요청을 다시 보내도 될까?’라는 질문을 받았습니다. 답의 근거는 모델에 아직 주지 않은 설명서 파일에만 있습니다. 앱은 모델에 사용 가능한 파일 읽기 도구와 필요한 입력을 알려 줍니다.

모델은 읽기 도구의 이름과 설명서 경로를 제시합니다. 이렇게 도구에 넘기는 입력값을 인수라고 합니다. 이때 모델이 아는 것은 어떤 파일을 요청할지까지입니다.

앱과 외부 도구가 서로 요청과 결과를 주고받는 규약으로 MCP(Model Context Protocol)가 있습니다. MCP의 파일 시스템 서버 예제에는 경로를 받아 텍스트를 읽는 read_text_file 도구가 있습니다. 앱은 허용한 작업과 경로인지 확인하고 서버에 실행을 요청합니다.

서버가 ‘같은 요청 ID와 같은 내용은 한 번만 저장한다’는 문장을 돌려주면 앱은 그 결과를 모델에 넘깁니다. 이제 모델은 두 조건을 근거로 답할 수 있습니다. 반대로 파일을 찾지 못했다면 읽기 실패 사실을 알려야 합니다. 파일에 규칙이 없다는 결론도 아직 내릴 수 없습니다.

GPT-6.3 Astra와 Gemini 4 Carbon의 문서에는 함수 호출 지원이 표시되어 있습니다. 실제로 어떤 파일을 읽을 수 있는지는 앱이 연결한 도구와 허용한 범위에 달려 있습니다.
