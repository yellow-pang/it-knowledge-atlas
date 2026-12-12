---
{
  "id": "performance-clock",
  "name": "경과 시간용 고해상도 시계",
  "aliases": [
    "performance.now"
  ],
  "tags": [
    "웹 성능"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "performance.now()는 현재 실행 환경의 시간 원점부터 흐른 시간을 밀리초 단위로 돌려줍니다.",
  "summary": "같은 환경에서 작업 전후의 차이를 구하면 시스템 시각을 조정해도 경과 시간을 잴 수 있습니다. 소수점 자릿수가 곧 측정 정확도를 보장하지는 않습니다.",
  "relations": [
    {
      "type": "related",
      "id": "monotonic-clock"
    },
    {
      "type": "related",
      "id": "animation-frame"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Performance: now() method - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Performance/now",
      "checked": "2026-12-12",
      "scope": "단조 시간과 시간 원점"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "두 탭의 performance.now()가 각각 700과 900입니다. 두 사건의 실제 시각 차이가 200밀리초일까요?",
    "answer": "탭별 시간 원점이 다를 수 있습니다. 같은 기준으로 맞추지 않은 두 값만으로는 실제 간격을 확정할 수 없습니다."
  }
}
---

목록 500개를 정렬하기 직전에 1320.5를, 직후에 1324.0을 읽었습니다. 같은 페이지의 performance.now()에서 얻은 두 값이므로 차이인 3.5밀리초를 구할 수 있습니다.

현재 날짜와 시각을 읽는 방식은 컴퓨터의 시계가 조정되면 값이 뒤로 갈 수 있습니다. 짧은 작업의 시작과 끝을 비교할 때는 단조롭게 흐르는 시간이 유용합니다.

한 번의 측정에 다른 작업이나 실행 환경의 영향이 섞일 수 있습니다. 아주 짧은 연산이라면 입력 조건을 고정하고 여러 번 재어 분포를 봅니다. 다른 페이지에서 잰 원시 값은 시간 원점부터 확인합니다.
