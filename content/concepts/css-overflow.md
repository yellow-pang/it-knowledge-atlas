---
{
  "id": "css-overflow",
  "name": "넘친 내용의 표시와 스크롤",
  "aliases": [
    "Overflow"
  ],
  "tags": [
    "CSS"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "overflow는 내용이 정해진 영역을 벗어날 때 표시하거나 잘라 내거나 스크롤로 볼 수 있도록 하는 속성입니다.",
  "summary": "내용을 보이지 않게 처리해도 데이터가 줄지는 않습니다. 긴 목록을 끝까지 읽어야 하는지부터 판단합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "css-box"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "overflow CSS property - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow",
      "checked": "2026-12-12",
      "scope": "auto와 hidden의 차이"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "행이 추가되어도 고정 높이 창에서 마지막 내역까지 읽게 하려면 auto와 hidden 중 무엇이 적합할까요?",
    "answer": "세로 방향에 auto를 적용합니다. 넘칠 때 스크롤로 접근할 수 있습니다. hidden으로 숨기는 것만으로는 마지막 행을 읽기 어렵습니다."
  }
}
---

높이 180픽셀인 알림 창에 줄마다 30픽셀을 쓰는 메시지 여덟 개를 넣습니다. 다른 여백은 없습니다. 내용은 240픽셀이라 마지막 두 줄이 영역을 벗어납니다.

세로 방향에 overflow-y를 auto로 두면 필요할 때 스크롤해 끝줄을 확인할 수 있습니다. hidden이면 넘친 부분은 잘리고 사용자가 직접 쓸 스크롤 막대가 제공되지 않습니다. 스크립트로 이동할 수 있는 경우는 남습니다.

높이를 고정하지 않아 상자가 내용만큼 자라는 상황에서는 같은 스크롤이 나타나지 않을 수 있습니다. 먼저 내용 높이와 실제 표시 영역 높이를 비교합니다.
