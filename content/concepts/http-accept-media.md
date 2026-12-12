---
{
  "id": "http-accept-media",
  "name": "HTTP 미디어 유형 협상",
  "aliases": [
    "Accept 헤더",
    "미디어 범위"
  ],
  "tags": [
    "표현 선택",
    "Content-Type"
  ],
  "domains": [
    "network"
  ],
  "definition": "HTTP의 Accept 요청 필드는 클라이언트가 받을 수 있는 응답 미디어 유형과 상대적인 선호도를 전달합니다.",
  "summary": "서버는 같은 자원을 여러 형식으로 제공할 수 있습니다. 요청이 선호한 유형과 응답에 실제로 담긴 유형은 서로 다른 필드에서 읽습니다.",
  "relations": [
    {
      "id": "http-message",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 9110",
      "url": "https://www.rfc-editor.org/rfc/rfc9110.html",
      "scope": "12.4.2절의 선호 가중치와 12.5.1절의 미디어 범위 및 구체성 우선순위",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "신문 앱이 image/*;q=0.6, image/png;q=0.8을 보냈습니다. PNG와 JPEG에 각각 적용할 값은 얼마인가요?",
    "answer": "구체적으로 지정한 PNG는 0.8이고 더 넓은 범위만 일치하는 JPEG는 0.6입니다."
  }
}
---

도서 목록 서비스가 JSON과 HTML을 모두 제공합니다. 모바일 앱은 JSON을 가장 잘 처리하지만 필요하면 HTML도 표시합니다. Accept에 application/json, text/html;q=0.4를 넣으면 이 차이를 전달할 수 있습니다.

q를 생략하면 기본값은 1입니다. 서버가 두 형식을 모두 제공하고 이 기준으로만 선택한다면 JSON이 우선입니다. 응답의 Content-Type을 읽으면 실제로 어떤 형식이 왔는지 판단할 수 있습니다.

넓은 범위와 구체적인 유형을 함께 썼다면 각 후보에 가장 구체적으로 맞는 항목의 가중치를 먼저 적용합니다. 예를 들어 text/*에 1을 주고 text/html에 0을 주면 HTML은 허용 범위에서 빠집니다.
