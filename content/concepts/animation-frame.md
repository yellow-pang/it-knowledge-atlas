---
{
  "id": "animation-frame",
  "name": "다음 화면 갱신을 위한 예약",
  "aliases": [
    "requestAnimationFrame"
  ],
  "tags": [
    "브라우저 렌더링"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "requestAnimationFrame은 브라우저가 다음 화면을 다시 그리기 전에 함수를 한 번 실행하도록 요청합니다.",
  "summary": "계속 움직이려면 다음 호출을 다시 예약합니다. 움직인 거리는 호출 횟수보다 전달받은 시각의 차이로 계산하면 화면 주사율의 영향을 줄일 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "reduced-motion"
    },
    {
      "type": "related",
      "id": "performance-clock"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Window: requestAnimationFrame() method - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame",
      "checked": "2026-12-12",
      "scope": "한 번의 호출과 프레임 시각"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "초당 80픽셀로 이동하는 물체를 시작 후 375밀리초에 그립니다. 시작점과의 거리는 얼마일까요?",
    "answer": "0.375초에 초당 80픽셀을 곱하면 30픽셀입니다. 실제로 받은 프레임 수는 계산에 필요하지 않습니다."
  }
}
---

진행 표시를 1초에 120픽셀 옮기려고 한 번 호출될 때마다 2픽셀씩 더했습니다. 초당 60회 실행되면 의도한 거리지만 120회 실행되면 두 배로 움직입니다.

처음 받은 시각을 기준으로 경과 시간을 구합니다. 250밀리초가 지났다면 120에 0.25를 곱해 시작점에서 30픽셀 떨어진 곳을 그립니다. 중간에 몇 번 그렸는지는 상관없습니다.

목표에 도달했으면 더 예약하지 않습니다. 배경 탭에서는 호출이 한동안 멈출 수 있으므로 다시 보일 때 경과 시간을 그대로 반영할지 일시 정지로 처리할지도 정합니다.
