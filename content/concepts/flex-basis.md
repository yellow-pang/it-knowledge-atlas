---
{
  "id": "flex-basis",
  "name": "플렉스 항목의 기준 크기",
  "aliases": [
    "Flex Basis"
  ],
  "tags": [
    "Flexbox"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "flex-basis는 여유 공간이나 부족분을 나누기 전에 플렉스 항목의 주축 크기를 계산할 출발점입니다.",
  "summary": "가로 배치에서는 너비를, 세로 배치에서는 높이를 생각하면 됩니다. 기준 크기와 실제로 배치된 크기는 달라질 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "flex-direction"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "flex-basis CSS property - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-basis",
      "checked": "2026-12-12",
      "scope": "주축의 초기 크기"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "세로 배치에서 높이는 120픽셀, flex-basis는 80픽셀입니다. 여백과 다른 제약이 없을 때 기준 크기와 auto로 바꾼 뒤의 기준은 얼마인가요?",
    "answer": "처음에는 80픽셀입니다. auto로 바꾸면 세로 주축의 높이 선언을 사용해 120픽셀에서 출발합니다."
  }
}
---

가로 메뉴 두 개에 각각 width 180픽셀을 지정합니다. 첫 항목의 flex-basis는 auto, 둘째는 100픽셀입니다. 안쪽 여백이나 테두리가 없고 다른 제한도 없다고 가정합니다.

첫 항목은 주축의 너비 선언을 가져와 180픽셀에서 출발합니다. 둘째는 명시한 기준 크기가 있어 100픽셀에서 출발합니다. 두 항목의 너비 선언이 같아도 출발점이 다릅니다.

부모가 넓고 늘어나도록 허용했다면 실제 너비는 이보다 커집니다. 반대로 공간이 좁다면 줄어들 수 있으므로 기준과 분배 결과를 따로 기록해 보세요.
