---
{
  "id": "image-density",
  "name": "픽셀 밀도별 그림 후보",
  "aliases": [
    "srcset density"
  ],
  "tags": [
    "반응형 이미지"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "픽셀 밀도 서술자는 같은 크기로 표시할 이미지 후보의 해상도 차이를 1x, 2x처럼 표현합니다.",
  "summary": "표시 크기가 일정한 로고나 아이콘에 적합합니다. 브라우저가 화면 밀도 등 환경을 고려해 사용할 파일을 선택합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "viewport-meta"
    },
    {
      "type": "related",
      "id": "alt-informative"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "<img> HTML image embed element - HTML | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img",
      "checked": "2026-12-12",
      "scope": "밀도 서술자와 그림 후보 선택"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "화면에서 항상 너비 80 CSS 픽셀인 로고의 3x 후보는 가로 몇 픽셀로 준비하나요?",
    "answer": "한 축의 표시 너비에 밀도 배수를 적용하면 240픽셀입니다. 화면에 배치할 너비는 여전히 80 CSS 픽셀입니다."
  }
}
---

프로필 사진은 어디서나 가로 48 CSS 픽셀로 보입니다. 화면에 따라 CSS 픽셀 하나를 여러 물리 픽셀로 나타내므로 가로 48픽셀짜리 원본만 주면 선명도가 떨어질 수 있습니다.

같은 사진을 가로 48과 96픽셀로 준비해 srcset에서 각각 1x와 2x로 표시합니다. 두 후보는 화면에서 차지할 공간이 같습니다. 2x 파일을 쓴다고 프로필 칸까지 두 배가 될 필요는 없습니다.

실제로 어느 파일이 선택됐는지 확인할 때는 요소의 currentSrc와 화면의 표시 크기를 함께 봅니다. 모든 사용자에게 큰 파일을 보내지 않고도 적절한 후보를 제공할 수 있습니다.
