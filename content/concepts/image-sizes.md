---
{
  "id": "image-sizes",
  "name": "표시 너비에 따른 그림 선택",
  "aliases": [
    "srcset sizes"
  ],
  "tags": [
    "반응형 이미지"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "sizes는 너비 서술자를 쓰는 이미지 후보 중에서 파일을 고를 때 예상 표시 너비를 알려 주는 속성입니다.",
  "summary": "srcset의 480w는 파일의 실제 너비를 가리킵니다. sizes는 조건별로 이미지가 차지할 공간을 알려 주므로 화면 전체와 구분해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "media-query"
    },
    {
      "type": "compare",
      "id": "image-density"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Using responsive images in HTML - HTML | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images",
      "checked": "2026-12-12",
      "scope": "너비 서술자와 예상 슬롯"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "가로 900 CSS 픽셀인 화면을 여백 없이 두 열로 나눴습니다. 각 그림에 100vw를 알리면 어떤 오차가 생길까요?",
    "answer": "실제 한 열은 450픽셀인데 900픽셀로 예상합니다. 필요 이상으로 큰 파일을 고르게 할 수 있습니다."
  }
}
---

너비 1200픽셀인 화면에서 본문은 세 열이며 각 사진의 표시 너비는 360 CSS 픽셀입니다. 사진 원본은 가로 400, 800, 1200픽셀 세 종류입니다.

각 파일에 400w, 800w, 1200w를 붙이고 큰 화면에서는 sizes로 360px을 알립니다. 픽셀 밀도 2배라면 약 720픽셀 분량이 필요하므로 800w가 유력한 후보입니다. 선택은 브라우저가 합니다.

사진이 세 열 중 한 칸인 360 CSS 픽셀만 차지하는데도 100vw로 알리면 큰 파일이 선택될 수 있습니다. 반대로 sizes만 바꾸어도 실제 배치가 달라지지는 않습니다. CSS의 열 배치와 조건을 함께 맞춥니다.
