---
{
  "id": "model-context-protocol",
  "name": "모델 컨텍스트 프로토콜",
  "aliases": [
    "Model Context Protocol",
    "MCP",
    "모델 문맥 프로토콜"
  ],
  "tags": [
    "호스트",
    "클라이언트",
    "리소스",
    "프롬프트",
    "도구"
  ],
  "domains": [
    "ai"
  ],
  "definition": "모델 컨텍스트 프로토콜은 AI 앱이 외부 서버가 제공하는 자료와 도구 등의 기능을 알아내고 이용할 때 따르는 통신 규약입니다.",
  "summary": "문서 서버와 일정 서버를 한 앱에 연결할 수 있습니다. 앱은 각 연결에서 제공하는 기능을 확인하고, 사용자가 고르는 지시문과 앱이 읽을 자료, 실행을 요청할 수 있는 작업을 구분합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "tool-calling"
    },
    {
      "type": "related",
      "id": "client-server"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Model Context Protocol · Architecture",
      "url": "https://modelcontextprotocol.io/specification/2025-11-25/architecture",
      "checked": "2026-12-12",
      "scope": "2025-11-25 규격의 호스트, 클라이언트와 서버의 연결 관계 및 기능 협상"
    },
    {
      "title": "Model Context Protocol · Server Features",
      "url": "https://modelcontextprotocol.io/specification/2025-11-25/server",
      "checked": "2026-12-12",
      "scope": "2025-11-25 규격의 프롬프트·리소스·도구 역할과 선택 주체"
    },
    {
      "title": "modelcontextprotocol/servers · README",
      "url": "https://github.com/modelcontextprotocol/servers",
      "checked": "2026-12-12",
      "scope": "Reference Servers의 Everything 예제에서 프롬프트·리소스·도구 지원"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "AI 앱이 문서 서버 하나와 일정 서버 하나에 MCP로 각각 연결합니다. 2025-11-25 규격의 구조에서 클라이언트는 몇 개가 필요할까요? 서버에서 안내문을 읽는 기능과 새 일정을 등록하는 작업은 각각 무엇으로 제공하면 자연스러울까요?",
    "answer": "서버마다 하나씩 클라이언트 두 개를 둡니다. 안내문은 리소스, 일정 등록은 도구로 제공할 수 있습니다. 도구가 제공된다는 사실과 앱이 실제 등록을 허용한 상태는 구분해야 합니다."
  },
  "comparisonTable": {
    "caption": "안내문을 바탕으로 일정을 만드는 예",
    "columns": [
      "형태",
      "제공하는 내용"
    ],
    "rows": [
      [
        "프롬프트",
        "일정 추출용 지시문"
      ],
      [
        "리소스",
        "날짜가 적힌 안내문"
      ],
      [
        "도구",
        "일정 등록 작업"
      ]
    ]
  }
}
---

학습용 AI 앱에서 안내문을 읽고 날짜를 찾아 일정 초안을 만들고 싶습니다. 문서와 일정을 서로 다른 서버에서 관리한다면 앱은 어느 서버에 어떤 기능이 있는지 알아야 합니다.

MCP의 2025-11-25 규격에서 연결을 관리하는 앱을 호스트라고 합니다. 호스트가 만든 클라이언트 하나는 서버 하나와 연결합니다. 연결을 시작할 때 양쪽은 자신이 지원하는 기능을 알립니다.

서버가 제공할 수 있는 기능에는 세 가지 대표적인 형태가 있습니다. 사용자가 고를 수 있는 ‘주요 일정 추출’ 지시문은 프롬프트, 앱에서 읽을 안내문은 리소스, 날짜를 받아 일정을 등록하는 작업은 도구로 표현할 수 있습니다.

공개 예제 서버 Everything은 세 가지를 모두 시험해 볼 수 있게 구성되어 있습니다. 모든 서버가 세 가지를 다 제공하는 것은 아닙니다. 안내문을 읽을 수 있다는 사실만으로 일정 등록 도구가 있거나 실행 허가가 났다고 판단할 수 없습니다.
