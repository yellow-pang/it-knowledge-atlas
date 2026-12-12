---
{
  "id": "user-timing",
  "name": "작업 구간의 시간 측정",
  "aliases": [
    "User Timing"
  ],
  "tags": [
    "웹 성능"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "사용자 시간 측정은 애플리케이션이 정한 사건에 표식을 남기고 두 시점 사이의 길이를 성능 기록으로 만드는 방법입니다.",
  "summary": "performance.mark로 시점을 표시하고 performance.measure로 구간을 만듭니다. 이름은 실제로 끝난 단계를 나타내야 측정값을 해석할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "performance-clock"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "User timing - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Performance_API/User_timing",
      "checked": "2026-12-12",
      "scope": "표식과 구간 기록"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "저장 요청 직전과 응답 해석 직후를 표시했습니다. 이 차이를 서버 계산 시간이라고 부를 수 있을까요?",
    "answer": "통신과 클라이언트의 읽기 시간도 포함됩니다. 서버 내부 시간은 별도 측정이 필요합니다."
  }
}
---

검색 시작이 100밀리초, 본문 해석 완료가 260밀리초, 목록 요소 삽입이 300밀리초였습니다. 전체 200밀리초 중 어느 단계가 큰지 나누어 보고 싶습니다.

세 위치에서 각각 표식을 남깁니다. 시작부터 해석 완료까지 측정하면 160밀리초, 거기서 요소 삽입까지는 40밀리초입니다. 앞 구간에는 통신과 응답 읽기, 해석 시간이 함께 들어 있습니다.

마지막 이름을 ‘화면 표시 완료’로 잡으면 실제로 픽셀이 나타난 시각까지 쟀다고 오해합니다. 겹쳐 실행되는 검색이라면 요청별로 표식도 구별해야 다른 검색의 시작과 짝지어지지 않습니다.
