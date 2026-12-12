---
{
  "id": "http-cache",
  "name": "HTTP 캐시와 재검증",
  "aliases": [
    "HTTP Cache",
    "ETag",
    "Cache-Control",
    "HTTP 캐시"
  ],
  "tags": [
    "304",
    "If-None-Match",
    "no-cache",
    "no-store"
  ],
  "domains": [
    "network"
  ],
  "definition": "HTTP 캐시는 받은 응답을 저장했다가 조건이 맞는 다음 요청에 재사용하는 장치입니다.",
  "summary": "책 표지 파일을 다시 열 때 보관한 파일을 바로 쓸 수도 있고, 서버에 바뀌었는지만 확인한 뒤 쓸 수도 있습니다. 두 경우는 서버와 다시 통신하는지에서 차이가 납니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "http-status"
    },
    {
      "type": "prerequisite",
      "id": "http-method"
    },
    {
      "type": "related",
      "id": "dns"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "RFC 9111 · 4.2 신선도",
      "url": "https://www.rfc-editor.org/rfc/rfc9111.html#section-4.2",
      "checked": "2026-12-12",
      "scope": "응답 나이와 신선도 수명"
    },
    {
      "title": "RFC 9111 · 5.2.2 응답 캐시 지시",
      "url": "https://www.rfc-editor.org/rfc/rfc9111.html#section-5.2.2",
      "checked": "2026-12-12",
      "scope": "max-age, 인자 없는 no-cache, no-store"
    },
    {
      "title": "RFC 9110 · 13.1.2 If-None-Match",
      "url": "https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.2",
      "checked": "2026-12-12",
      "scope": "조건부 GET, ETag와 304 응답"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "저장한 표지의 신선한 기간이 지났고 ETag가 있습니다. 무엇을 보내고 304를 받으면 어떤 파일을 쓸까요? 애초에 저장을 금지하는 지시도 말해 보세요.",
    "answer": "ETag 값을 If-None-Match에 넣어 조건부 GET을 보냅니다. 304이면 보관한 본문을 사용합니다. 저장을 금지하는 응답 지시는 no-store입니다."
  }
}
---

DNS 캐시는 이름을 조회한 결과를 보관합니다. 여기서 다룰 HTTP 캐시는 그 사이트에서 받은 표지 파일 같은 응답을 보관합니다.

같은 표지를 GET으로 요청하고 다른 제한은 없다고 합시다. 저장 가능한 응답에 Cache-Control 값이 max-age=60으로 주어졌습니다. 응답의 현재 나이가 20초라면 아직 신선해 바로 재사용할 수 있습니다.

나이가 70초가 됐습니다. 기존 응답에 버전 구분표 역할을 하는 ETag가 있다면 그 값을 If-None-Match에 담아 조건부 GET으로 확인할 수 있습니다.

서버가 비교해 일치하면 304 응답으로 본문을 다시 보내지 않고 캐시의 파일을 쓰게 할 수 있습니다. 내용이 바뀌었다면 새 본문을 담은 200 응답을 받을 수 있습니다.

응답의 no-cache는 인자 없이 쓰면 재사용 전에 성공적으로 검증해야 한다는 뜻입니다. no-store는 그 응답을 캐시에 저장하지 말라는 뜻입니다. 이름만 보고 둘을 같은 지시로 해석하면 안 됩니다.
