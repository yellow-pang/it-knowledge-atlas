---
{
  "id": "playwright-retrying-assertion",
  "name": "Playwright의 자동 재시도 검증",
  "aliases": [
    "Auto-retrying Assertion",
    "웹 우선 검증",
    "Web-first Assertion"
  ],
  "tags": [
    "Playwright",
    "비동기 화면",
    "제한 시간",
    "toHaveText"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "자동 재시도 검증은 화면이 기대한 상태가 됐는지 제한 시간 안에서 여러 번 확인하고 조건이 충족되면 성공으로 판단하는 방식입니다.",
  "summary": "저장 직후에는 ‘저장 중’이 보이다가 응답을 받으면 ‘저장 완료’로 바뀝니다. 저장 동작은 한 번 실행하고 표시 상태만 다시 확인하면 실행할 때마다 다른 응답 시간을 견딜 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "playwright-locator"
    },
    {
      "type": "related",
      "id": "http-idempotency"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Playwright · Assertions",
      "url": "https://playwright.dev/docs/test-assertions",
      "checked": "2026-12-12",
      "scope": "Auto-retrying assertions와 Non-retrying assertions에서 재시도 대상과 제한 시간 구분"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 번 누른 뒤 상태가 ‘처리 중’에서 0.8초 후 ‘완료’로 바뀌어 유지됩니다. 0.3초 뒤 한 번만 읽는 검사와 2초 동안 반복해서 ‘완료’를 확인하는 검사는 각각 어떻게 되나요? 그동안 버튼을 다시 눌러야 하나요?",
    "answer": "0.3초에는 처리 중이므로 한 번만 읽는 검사는 실패합니다. 2초 안에 완료 상태를 다시 읽으면 반복 검사는 성공합니다. 결과 확인만 반복하고 버튼은 다시 누르지 않습니다."
  }
}
---

테스트에서 ‘신청’ 버튼을 눌렀습니다. 개발 환경에서는 0.1초, 다른 작업이 많은 날에는 1초 뒤에 ‘신청 완료’가 표시됩니다. 항상 0.5초를 기다린 뒤 한 번만 검사하면 같은 기능인데도 결과가 갈립니다.

Playwright의 toHaveText처럼 재시도를 지원하는 검증에는 상태 표시를 찾는 로케이터와 기대 문구를 전달합니다. 도구는 화면 요소를 다시 찾고 문구를 비교하다가 일치하면 끝냅니다. 끝내 일치하지 않으면 제한 시간에 실패합니다.

이때 검증의 완료를 기다리도록 테스트를 작성해야 합니다. 먼저 화면에서 문자열을 한 번 꺼내 변수에 저장한 뒤 그 변수만 확인하면 화면이 바뀌어도 변수에 담긴 이전 값은 바뀌지 않습니다.

신청 버튼까지 거듭 누르면 신청 자체가 두 번 접수될 수 있습니다. 재시도할 대상은 화면 상태를 읽는 검사입니다. 완료 문구가 잠깐 나타났다 사라지는 문제까지 확인하려면 그 뒤에도 어떤 상태가 유지되어야 하는지 별도로 정합니다.
