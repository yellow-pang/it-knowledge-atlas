---
{
  "id": "grid-tracks",
  "name": "그리드 트랙과 남은 공간",
  "aliases": [
    "Grid Template Columns"
  ],
  "tags": [
    "CSS Grid"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "CSS 그리드의 트랙은 이웃한 두 격자선 사이에 있는 행이나 열의 공간입니다.",
  "summary": "고정 열과 유동 열을 섞으면 고정 크기와 간격을 먼저 확보하고 남은 공간을 나눌 수 있습니다. fr은 그 몫을 나타내는 단위입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "css-box"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "grid-template-columns CSS property - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-columns",
      "checked": "2026-12-12",
      "scope": "고정 크기와 fr 단위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "가로 660픽셀, 열은 180px 1fr 3fr이고 간격과 최소 크기 제약이 없습니다. 각 열은 얼마인가요?",
    "answer": "180을 빼면 480이 남습니다. 그중 한 몫은 120이므로 세 열은 180, 120, 360픽셀입니다."
  }
}
---

가로 800픽셀인 카드 화면에 메뉴, 본문, 설명 열을 둡니다. grid-template-columns에 200px 2fr 1fr을 지정하고 열 간격은 없다고 합시다. 각 열의 내용은 충분히 짧습니다.

메뉴가 차지하는 200픽셀을 빼면 600픽셀이 남습니다. 이를 세 몫으로 나누므로 본문은 400, 설명은 200픽셀입니다. 화면을 950픽셀로 넓히면 본문은 500, 설명은 250이 됩니다.

800픽셀 전체를 세 몫으로 나누지 않은 이유는 고정 열이 있기 때문입니다. 긴 내용 때문에 열의 최소 크기가 커지면 단순 비례 계산과 달라질 수도 있습니다.
