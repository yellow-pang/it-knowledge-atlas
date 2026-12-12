---
{
  "id": "alt-functional",
  "name": "기능 이미지의 접근 가능한 이름",
  "aliases": [
    "Functional Images"
  ],
  "tags": [
    "웹 접근성"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "기능 이미지의 접근 가능한 이름은 이미지로 조작하는 버튼이나 링크가 어떤 일을 하는지 알려 주는 이름입니다.",
  "summary": "아이콘의 모양이 같아도 동작은 다를 수 있습니다. 주변 글과 합쳐서 한 번만 뜻이 전달되도록 정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "html-button"
    },
    {
      "type": "prerequisite",
      "id": "alt-informative"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Functional Images | Web Accessibility Initiative (WAI) | W3C",
      "url": "https://www.w3.org/WAI/tutorials/images/functional/",
      "checked": "2026-12-12",
      "scope": "동작과 목적지를 알리는 텍스트"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "돋보기만 있는 두 버튼 중 하나는 검색을 실행하고 하나는 지도를 확대합니다. 두 이름을 어떻게 구별할까요?",
    "answer": "‘검색 실행’과 ‘지도 확대’처럼 동작을 구별합니다. 둘 다 ‘돋보기’라 하면 결과를 예측하기 어렵습니다."
  }
}
---

학습 노트를 인쇄하는 버튼 안에 프린터 그림 하나만 있습니다. 대체 텍스트가 ‘회색 프린터’라면 장치 목록을 여는지 현재 노트를 인쇄하는지 모호합니다.

버튼이 다른 이름을 갖지 않는다면 내부 이미지에 alt="노트 인쇄"를 줍니다. 버튼 안에 같은 문구가 글로도 있다면 그림에는 빈 alt를 두어 이름이 두 번 이어지지 않게 합니다.

프린터 관리 페이지로 이동하는 링크에 같은 그림을 쓴다면 ‘프린터 관리’가 더 정확합니다. 그림을 가린 상태로 어떤 결과가 일어날지 설명해 봅니다.
