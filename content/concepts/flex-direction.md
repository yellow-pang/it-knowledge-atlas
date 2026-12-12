---
{
  "id": "flex-direction",
  "name": "플렉스 주축과 교차축",
  "aliases": [
    "Flex Direction"
  ],
  "tags": [
    "Flexbox"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "플렉스 레이아웃의 주축은 항목을 늘어놓는 방향이고 교차축은 그 방향과 직각을 이루는 축입니다.",
  "summary": "한 줄로 놓인 요소의 정렬을 바꿀 때는 왼쪽과 위쪽을 외우기보다 어느 쪽이 주축인지 먼저 봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "css-box"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "flex-direction CSS property - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-direction",
      "checked": "2026-12-12",
      "scope": "행과 열의 진행 방향"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "가로쓰기 화면의 도구 모음이 column으로 배치돼 있습니다. 각 항목을 수평 가운데에 놓으려면 어느 축과 속성을 볼까요?",
    "answer": "교차축이 가로입니다. 부모의 align-items를 center로 두고 항목에 따로 정렬을 지정했는지도 살핍니다."
  }
}
---

가로쓰기로 왼쪽에서 오른쪽으로 읽는 화면에 도구 세 개가 있습니다. 부모에 display를 flex로 두고 flex-direction을 row로 하면 첫 도구부터 가로로 놓입니다.

부모 높이가 충분할 때 align-items를 center로 두면 각 도구는 교차축인 세로 방향의 가운데로 갑니다. 도구 전체를 가로로 모으는 일은 주축의 justify-content가 맡습니다.

이제 방향만 column으로 바꾸면 주축은 세로, 교차축은 가로가 됩니다. 정렬 속성은 그대로인데 가운데로 모이는 방향이 바뀌는 이유입니다.
