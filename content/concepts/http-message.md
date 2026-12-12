---
{
  "id": "http-message",
  "name": "HTTP 요청과 응답",
  "aliases": [
    "HTTP",
    "HTTP Request",
    "HTTP Response",
    "HTTP 요청"
  ],
  "tags": [
    "헤더",
    "본문",
    "메시지"
  ],
  "domains": [
    "network"
  ],
  "definition": "HTTP는 클라이언트가 자원에 대해 요청을 보내고 서버가 처리 결과를 응답하는 규칙입니다.",
  "summary": "책 소개를 읽을 때 브라우저는 어떤 책을 원하는지 보내고 서버는 처리 결과와 책 정보를 돌려줍니다. 데이터의 형식과 데이터 자체도 구별해서 읽을 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "web-url"
    },
    {
      "type": "related",
      "id": "tcp"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "RFC 9110 · 6 메시지 추상화",
      "url": "https://www.rfc-editor.org/rfc/rfc9110.html#section-6",
      "checked": "2026-12-12",
      "scope": "요청·응답 제어 정보, 헤더와 본문 유무"
    },
    {
      "title": "RFC 9110 · 8.3 Content-Type",
      "url": "https://www.rfc-editor.org/rfc/rfc9110.html#section-8.3",
      "checked": "2026-12-12",
      "scope": "표현의 미디어 유형"
    },
    {
      "title": "RFC 9110 · 15 상태 코드",
      "url": "https://www.rfc-editor.org/rfc/rfc9110.html#section-15",
      "checked": "2026-12-12",
      "scope": "200·204와 404의 의미"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "11번 책 소개를 읽을 때 GET과 /books/11은 무엇을 지정할까요? 응답의 200, Content-Type과 실제 소개 글의 역할도 구분해 보세요.",
    "answer": "요청의 GET은 동작, 경로는 대상을 가리킵니다. 응답의 200은 성공, Content-Type 헤더는 내용의 형식, 소개 글은 본문입니다."
  }
}
---

브라우저에서 11번 책 소개를 엽니다. 요청에서 GET은 내용을 가져오려는 동작인 메서드이고 /books/11은 이 사이트에서 원하는 책을 가리키는 경로입니다.

서버는 응답에 200처럼 처리 결과를 나타내는 상태 코드를 담습니다. 여기서 200은 요청이 성공했다는 뜻입니다. 책을 찾지 못한 경우에는 404를 보낼 수 있습니다.

메시지에 붙는 부가 정보를 헤더라고 합니다. 응답의 Content-Type이 text/html이면 전달한 내용을 HTML 문서로 해석할 수 있습니다. 책 제목과 소개가 들어 있는 문서 자체는 본문입니다.

모든 응답에 본문이 있는 것은 아닙니다. 예를 들어 204는 처리가 성공했고 보낼 본문이 없다는 뜻입니다. 아무런 응답도 받지 못한 경우에는 이 코드조차 알 수 없습니다.
