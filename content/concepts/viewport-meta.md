---
{
  "id": "viewport-meta",
  "name": "모바일 뷰포트 설정",
  "aliases": [
    "Viewport Meta"
  ],
  "tags": [
    "반응형 웹"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "뷰포트 메타 설정은 모바일 브라우저가 페이지 배치에 사용할 기준 너비와 초기 확대 비율을 정하도록 안내합니다.",
  "summary": "휴대전화에서 글씨와 버튼이 통째로 작아 보이면 먼저 페이지가 어느 너비를 기준으로 배치됐는지 살펴봅니다.",
  "relations": [
    {
      "type": "related",
      "id": "web-url"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "<meta name=\"viewport\"> HTML attribute value - HTML | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport",
      "checked": "2026-12-12",
      "scope": "device-width와 초기 배율"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "뷰포트를 기기 너비로 맞췄는데 한 그림만 넘칩니다. 어디를 먼저 확인할까요?",
    "answer": "그림과 부모의 고정 너비, 최대 너비를 확인합니다. 뷰포트 설정이 개별 요소의 크기까지 바꾸지는 않습니다."
  }
}
---

화면 너비가 CSS 픽셀로 390인 휴대전화에 데스크톱용 페이지를 엽니다. 모바일 설정이 빠지면 브라우저가 더 넓은 가상 화면에 문서를 배치하고 전체를 축소해 보여 줄 수 있습니다.

문서 머리 부분의 meta 요소에 name="viewport"를 주고 content에 width=device-width, initial-scale=1을 둡니다. 기기의 CSS 픽셀 너비에 맞춰 배치를 시작하려는 설정입니다.

이 상태에서도 표 자체가 900픽셀로 고정돼 있으면 넘칠 수 있습니다. 화면 전체가 작게 보이는 문제와 특정 요소만 바깥으로 나가는 문제를 구별합니다. 사용자가 필요할 때 확대할 수 있는지도 살핍니다.
