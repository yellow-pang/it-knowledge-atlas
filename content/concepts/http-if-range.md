---
{
  "id": "http-if-range",
  "name": "HTTP 버전 조건부 이어받기",
  "aliases": [
    "If-Range",
    "범위 검증자"
  ],
  "tags": [
    "다운로드 재개",
    "표현 변경"
  ],
  "domains": [
    "network"
  ],
  "definition": "If-Range는 이미 받은 조각과 서버의 현재 표현이 같은 버전일 때에만 범위 요청을 적용하도록 하는 HTTP 조건입니다.",
  "summary": "버전이 유지됐으면 남은 구간만 받고 바뀌었으면 새 표현 전체를 받을 수 있습니다. 바이트가 정확히 이어져야 하므로 약한 엔터티 태그를 사용할 수 없습니다.",
  "relations": [
    {
      "id": "http-range-result",
      "type": "prerequisite"
    },
    {
      "id": "http-validator-strength",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 9110",
      "url": "https://www.rfc-editor.org/rfc/rfc9110.html",
      "scope": "13.1.5절의 If-Range 강한 검증과 불일치 시 Range 무시",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "파일 조각과 함께 W/\"v5\"만 보관했습니다. 이 값을 If-Range에 그대로 사용해도 될까요?",
    "answer": "약한 태그는 If-Range에 사용할 수 없습니다. 적절한 강한 검증자가 없다면 전체 표현을 새로 받는 편이 안전합니다."
  }
}
---

지도 파일을 내려받다가 2000바이트까지 저장한 뒤 연결이 끊겼습니다. 다시 연결하는 사이 서버에서 파일 맨 앞에 새 지점 목록을 추가했다면 예전 위치를 기준으로 뒷부분만 이어 붙일 때 일부 내용이 겹치거나 빠집니다.

클라이언트는 처음에 받은 강한 엔터티 태그를 If-Range에 넣고 Range로 bytes=2000-을 요청합니다. 서버가 이 조건을 평가해 같은 버전으로 확인하면 남은 부분을 206으로 돌려줄 수 있습니다.

버전이 바뀌면 서버는 범위 지정을 무시합니다. 다른 문제가 없다면 새 자료 전체를 200으로 보낼 수 있으므로 클라이언트는 이전 조각을 교체합니다. 별도의 조건 실패를 받은 뒤 전체 파일을 다시 요청하는 왕복을 줄일 수 있습니다.
