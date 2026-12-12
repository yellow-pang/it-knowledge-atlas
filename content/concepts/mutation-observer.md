---
{
  "id": "mutation-observer",
  "name": "문서 구조 변경 관찰",
  "aliases": [
    "MutationObserver"
  ],
  "tags": [
    "브라우저 렌더링"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "MutationObserver는 지정한 노드에서 자식 목록이나 속성, 텍스트 데이터 등의 변경을 모아 알려 줍니다.",
  "summary": "필요한 위치와 변경 종류를 선택합니다. 구조가 달라지는 일과 화면에 그려지는 크기가 변하는 일은 서로 다를 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "dom-selector-list"
    },
    {
      "type": "compare",
      "id": "resize-observer"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MutationObserver: observe() method - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver/observe",
      "checked": "2026-12-12",
      "scope": "관찰할 노드와 변경 종류"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "기존 이미지의 alt 속성만 바뀔 때 기록하려면 어떤 설정을 고를까요?",
    "answer": "속성 관찰을 켜고 attributeFilter에 ['alt']처럼 속성 이름을 배열로 전달합니다. 하위 이미지도 포함하려면 subtree를 함께 켭니다."
  }
}
---

외부 편집기가 본문에 그림 요소를 추가할 때마다 오른쪽의 그림 수를 갱신해야 합니다. 사용자가 직접 붙여 넣기도 하고 편집기가 한꺼번에 여러 그림을 넣기도 합니다.

본문을 대상으로 childList를 켜면 바로 아래 자식의 추가와 삭제를 받습니다. 문단 안에 들어간 그림까지 찾으려면 subtree도 켭니다. 여러 변경이 함께 전달될 수 있어 알림 한 번당 1을 더하면 맞지 않습니다.

최종 목록을 세어 본문 바깥의 숫자만 바꿉니다. 이미 있던 그림의 다운로드가 끝나 높이만 달라진 상황이라면 크기를 관찰하는 도구가 더 알맞습니다.
