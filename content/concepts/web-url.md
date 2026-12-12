---
{
  "id": "web-url",
  "name": "웹 주소의 구조",
  "aliases": [
    "URL",
    "Uniform Resource Locator",
    "웹 주소",
    "웹주소"
  ],
  "tags": [
    "호스트",
    "경로",
    "쿼리",
    "프래그먼트"
  ],
  "domains": [
    "network"
  ],
  "definition": "웹 URL은 웹에서 찾으려는 자원의 위치와 접근 방법을 나타내는 주소입니다.",
  "summary": "도서관 사이트에서 검색어만 바꾸는 것과 같은 페이지의 목차로 이동하는 것은 다릅니다. 주소에서 물음표와 우물정자 뒤를 구분해 보세요.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "client-server"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "RFC 3986 · 3 URI 구성",
      "url": "https://www.rfc-editor.org/rfc/rfc3986.html#section-3",
      "checked": "2026-12-12",
      "scope": "스킴, 호스트, 경로, 쿼리와 프래그먼트 분리"
    },
    {
      "title": "RFC 9110 · 7.1 요청 대상 결정",
      "url": "https://www.rfc-editor.org/rfc/rfc9110.html#section-7.1",
      "checked": "2026-12-12",
      "scope": "대상 URI에서 프래그먼트 제외"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "경로와 그 뒤가 /books?q=moon#reviews입니다. 서버에 전달할 경로와 쿼리는 어디까지이고, 브라우저에서 따로 쓰는 부분은 무엇일까요?",
    "answer": "경로는 /books이고 쿼리는 q=moon입니다. #reviews는 프래그먼트로 요청 대상에서 빠지며 브라우저가 문서 안의 위치를 가리킬 때 쓸 수 있습니다."
  }
}
---

https://library.example/books?q=moon#reviews 라는 예시 주소를 살펴봅시다. https는 접근 방식을 나타내는 스킴이고 library.example은 접속할 호스트 이름입니다.

호스트 뒤의 /books는 경로입니다. 물음표 뒤의 q=moon은 쿼리입니다. 이 사이트는 q를 검색어로 쓰기로 했습니다. 쿼리의 의미는 서비스가 정합니다.

우물정자 뒤의 reviews는 프래그먼트입니다. 이 문서에 reviews라는 위치가 있으면 브라우저에서 그곳을 가리킬 수 있습니다. 서버에 책 목록을 요청할 때 #reviews 부분은 보내지 않습니다.

따라서 검색어를 바꾸려면 q의 값을, 같은 문서에서 가리킬 위치를 바꾸려면 프래그먼트를 살펴봅니다.
