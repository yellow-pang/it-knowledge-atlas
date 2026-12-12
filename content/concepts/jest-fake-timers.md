---
{
  "id": "jest-fake-timers",
  "name": "Jest 가상 타이머",
  "aliases": [
    "Fake Timers",
    "Timer Mocks",
    "가짜 타이머"
  ],
  "tags": [
    "Jest",
    "디바운스",
    "advanceTimersByTime"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "가상 타이머는 예약된 작업을 실제 시간의 흐름과 분리해 테스트가 지정한 만큼 시간을 옮겨 가며 실행할 수 있게 하는 도구입니다.",
  "summary": "입력이 멈춘 뒤에만 검색한다면 기다리는 동안 새 입력이 들어왔을 때 이전 예약이 취소되어야 합니다. 가상 시계를 움직여 취소된 시점과 새 예약이 실행되는 시점을 따로 확인할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "jest-mock-function"
    },
    {
      "type": "related",
      "id": "boundary-value-analysis"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Jest · Timer Mocks",
      "url": "https://jestjs.io/docs/timer-mocks",
      "checked": "2026-12-12",
      "scope": "useFakeTimers와 useRealTimers의 타이머 교체·복원, advanceTimersByTime의 대기 작업 실행 조건"
    },
    {
      "title": "Jest · Mock Functions",
      "url": "https://jestjs.io/docs/mock-functions",
      "checked": "2026-12-12",
      "scope": "모의 함수 생성과 mock.calls의 호출 순서·인수 기록"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "마지막 입력 뒤 300밀리초가 지나면 한 번 검색하고 새 입력은 이전 예약을 취소합니다. 0밀리초에 ‘책’, 120밀리초에 ‘책장’을 입력했습니다. 가상 시계가 300, 419, 420밀리초를 가리킬 때 누적 호출 횟수와 검색어는 무엇인가요?",
    "answer": "첫 예약은 취소됐습니다. 300과 419밀리초에는 각각 0회, 120+300인 420밀리초에는 ‘책장’으로 1회입니다."
  }
}
---

검색창에 글자를 입력할 때마다 바로 요청하지 않고 마지막 입력에서 200밀리초가 흐른 뒤 검색하기로 합니다. 중간에 입력이 바뀌면 이전 예약을 취소하고 기다리는 시간을 새로 셉니다. 이 방식을 디바운스라고 합니다.

Jest에서 useFakeTimers로 타이머를 교체하고 검색 함수에는 호출을 기록하는 모의 함수를 연결합니다. 처음 ‘시’를 입력하고 advanceTimersByTime으로 80밀리초를 진행한 뒤 ‘시계’로 바꿉니다.

120밀리초를 더 움직이면 처음부터 200밀리초가 지납니다. ‘시’를 검색할 예정이던 시점이지만 예약이 취소됐으므로 호출 기록은 비어 있어야 합니다. 여기서 80밀리초를 더 진행하면 ‘시계’가 한 번 기록됩니다.

마지막 검색어만 확인하면 ‘시’ 요청도 나갔다가 ‘시계’로 덮인 실수를 놓칠 수 있습니다. 중간 횟수와 마지막 인수를 함께 확인하고, 다른 테스트에 가상 시간이 이어지지 않도록 useRealTimers로 복원합니다.
