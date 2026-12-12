---
{
  "id": "fetch-options",
  "name": "브라우저의 요청 구성",
  "aliases": [
    "RequestInit"
  ],
  "tags": [
    "Fetch"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "RequestInit은 fetch로 보낼 요청의 메서드와 헤더, 본문 같은 옵션을 지정하는 객체입니다.",
  "summary": "서버가 약속한 데이터 표현과 실제 본문을 일치시킵니다. 요청의 성격에 따라 값이 들어갈 위치도 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "http-method"
    },
    {
      "type": "prerequisite",
      "id": "http-message"
    },
    {
      "type": "related",
      "id": "api-request-body"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "RequestInit - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/RequestInit",
      "checked": "2026-12-12",
      "scope": "요청 메서드와 헤더, 본문"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "서버가 JSON을 요구합니다. 본문이 [object Object]로 찍혔다면 어떤 부분을 먼저 점검할까요?",
    "answer": "일반 객체를 그대로 body에 줬는지 확인합니다. JSON 문자열로 변환하고 해당 형식을 알리는 헤더도 맞춥니다."
  }
}
---

메모를 찾을 때와 만들 때 모두 제목이 필요합니다. 조회 API가 GET을 받는다면 제목은 검색 조건으로 주소에 넣습니다. 브라우저의 fetch는 GET이나 HEAD 요청에 본문을 허용하지 않습니다.

생성 API는 POST로 JSON 객체를 받습니다. method를 POST로 정하고 body에 JSON.stringify로 변환한 문자열을 넣습니다. Content-Type에는 application/json을 지정합니다.

헤더는 본문을 어떻게 읽어야 하는지 알릴 뿐 객체를 JSON으로 변환하지 않습니다. 서버에서 해석 오류가 나면 개발자 도구에서 요청 방식과 실제로 보낸 글자, 헤더를 함께 봅니다.
