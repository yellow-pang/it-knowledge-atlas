---
{
  "id": "performance-observer",
  "name": "성능 기록 구독",
  "aliases": [
    "PerformanceObserver"
  ],
  "tags": [
    "웹 성능"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "PerformanceObserver는 관심 있는 유형의 성능 기록이 생겼을 때 묶음으로 받아 처리하는 인터페이스입니다.",
  "summary": "모든 기록을 반복 조회하지 않고 필요한 유형을 구독합니다. 이미 발생한 기록이 필요하다면 버퍼에 남은 항목의 포함 여부를 정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "user-timing"
    },
    {
      "type": "related",
      "id": "resource-timing"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PerformanceObserver: observe() method - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/PerformanceObserver/observe",
      "checked": "2026-12-12",
      "scope": "기록 유형과 버퍼 구독"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "구간 측정 기록만 받고 싶습니다. 표식과 구간 중 어느 유형을 구독해야 할까요?",
    "answer": "두 시점의 차이를 담은 measure를 구독합니다. mark는 개별 시점을 나타내므로 구간 길이와 다릅니다."
  }
}
---

페이지가 열린 뒤 분석 모듈을 늦게 시작했습니다. 그 사이 주요 이미지 세 장의 다운로드는 끝났습니다. 새로 도착하는 자원만 관찰하면 가장 궁금했던 세 건을 놓칠 수 있습니다.

observe에 type을 resource로 정하고 buffered를 true로 주면 이미 버퍼에 남은 해당 유형의 기록도 받을 수 있습니다. 콜백 한 번에 여러 건이 올 수 있어 목록을 순회합니다.

버퍼에는 한계가 있으므로 삭제된 과거 기록까지 되살리지는 못합니다. 관찰을 시작한 시점과 수집한 범위를 함께 남겨야 초기 기록이 없는 경우와 실제 요청이 없던 경우를 구별할 수 있습니다.
