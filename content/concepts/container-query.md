---
{
  "id": "container-query",
  "name": "컨테이너 크기 쿼리",
  "aliases": [
    "Container Query"
  ],
  "tags": [
    "반응형 웹"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "컨테이너 크기 쿼리는 요소가 들어 있는 기준 영역의 크기를 보고 그 안에 적용할 스타일을 고릅니다.",
  "summary": "한 화면에서도 본문 카드와 옆 칸 카드의 폭은 다릅니다. 같은 카드를 두 위치에 쓸 때는 각각에 주어진 공간이 더 좋은 기준일 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "media-query"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "CSS container queries - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries",
      "checked": "2026-12-12",
      "scope": "크기 기준과 상위 컨테이너"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "폭 900인 화면에서 폭 360인 패널만 500으로 늘립니다. 400 이상을 기준으로 하는 화면 쿼리와 패널 크기 쿼리 중 어느 판정이 바뀔까요?",
    "answer": "화면은 계속 조건을 만족합니다. 패널은 360에서 500으로 바뀌므로 그 패널을 기준으로 한 조건만 거짓에서 참으로 바뀝니다."
  }
}
---

가로쓰기 페이지에 너비 700픽셀인 본문과 280픽셀인 옆 칸이 있습니다. 같은 상품 카드에서 폭이 충분하면 사진 옆에 설명을 놓고 좁으면 아래로 내리려 합니다.

각 카드의 바깥 상자에 container-type을 inline-size로 설정합니다. @container (min-width: 400px) 안에 자식 카드의 가로 배치 규칙을 둡니다. 안쪽에 다른 기준 상자는 없다고 가정합니다.

본문 쪽은 조건을 만족하고 옆 칸은 기본 세로 배치를 씁니다. 창을 그대로 둔 채 옆 칸을 450픽셀로 늘리면 이쪽도 가로로 바뀝니다. 조건을 판단할 상자와 바꿀 자식을 구분합니다.
