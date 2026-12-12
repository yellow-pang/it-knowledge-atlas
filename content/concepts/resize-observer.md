---
{
  "id": "resize-observer",
  "name": "요소 크기 관찰",
  "aliases": [
    "ResizeObserver"
  ],
  "tags": [
    "브라우저 렌더링"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "ResizeObserver는 관찰하는 요소의 상자 크기가 바뀌었을 때 그 변화를 알려 줍니다.",
  "summary": "창 크기가 그대로여도 내부 공간은 달라질 수 있습니다. 무엇을 배치할지에 맞춰 내용 영역과 테두리 포함 영역 중 기준을 고릅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "css-box-sizing"
    },
    {
      "type": "related",
      "id": "container-query"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "ResizeObserver - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver",
      "checked": "2026-12-12",
      "scope": "관찰 상자와 크기 변경 반복"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "창 크기를 바꾸지 않고 목록 옆에 상세 창을 열자 목록 열이 좁아졌습니다. 관찰 대상은 어디가 적합할까요?",
    "answer": "실제로 열을 담는 목록 영역을 관찰합니다. 그 너비가 달라질 때 표시할 열 수를 다시 계산할 수 있습니다."
  }
}
---

분석 화면에서 사이드바를 펼치면 차트의 자리가 720픽셀에서 480픽셀로 줄어듭니다. 브라우저 창의 너비는 그대로라 창의 resize 이벤트만 듣던 차트는 옛 크기를 유지합니다.

차트를 담은 요소를 관찰하고 새 내용 너비에 맞춰 눈금 수를 조절합니다. 안쪽 여백에는 눈금을 그리지 않는다면 그 여백까지 포함한 전체 너비보다 내용 영역이 계산에 맞습니다.

크기 알림을 받을 때마다 관찰한 요소 자체를 10픽셀씩 늘리면 다음 변경을 계속 만듭니다. 이미 목표 크기라면 멈추거나 부모의 측정값으로 자식만 그리도록 관계를 정합니다.
