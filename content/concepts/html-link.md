---
{
  "id": "html-link",
  "name": "하이퍼링크와 목적지",
  "aliases": [
    "Anchor"
  ],
  "tags": [
    "HTML"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "하이퍼링크는 a 요소의 href로 지정한 다른 자원이나 문서 안의 위치로 이동할 수 있게 하는 연결입니다.",
  "summary": "링크를 누르기 전에 목적지를 예상할 수 있게 씁니다. 긴 글에서는 특정 절에도 주소를 줄 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "web-url"
    },
    {
      "type": "related",
      "id": "html-heading"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "<a> HTML anchor element - HTML | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a",
      "checked": "2026-12-12",
      "scope": "href와 링크 문구, 문서 내부 이동"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "도움말의 환불 절에 id=\"refund\"가 있습니다. 목차에서 쓸 주소와 문구, 제목을 고칠 때 유지할 값은 무엇인가요?",
    "answer": "href에 #refund를 쓰고 ‘환불 절차’처럼 목적지를 적습니다. 기존 링크가 계속 동작하도록 대상의 id를 유지합니다."
  }
}
---

교육 일정 페이지 상단에 ‘접수 일정’과 ‘시험장 약도’ 링크를 만듭니다. 둘 다 ‘여기’라고 적으면 링크 목록만 듣는 사람은 어느 쪽이 약도인지 알기 어렵습니다.

약도 절의 제목에 id="map"을 붙이고 ‘시험장 약도’라는 글을 감싼 a 요소에 href="#map"을 둡니다. 같은 문서에 그 식별자를 가진 대상이 하나 있어야 원하는 위치를 분명히 가리킬 수 있습니다.

주소 끝에 #map을 붙여 새 탭에서 여세요. 스크롤 위치를 기억하는 코드 없이도 약도 절로 이동합니다. 제목을 바꿔도 식별자는 유지할 수 있습니다.
