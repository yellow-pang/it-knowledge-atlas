---
{
  "id": "playwright-response",
  "name": "요청에 맞는 응답 기다리기",
  "aliases": [
    "waitForResponse"
  ],
  "tags": [
    "Playwright"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "waitForResponse는 지정한 조건과 일치하는 네트워크 응답이 관찰될 때까지 기다립니다.",
  "summary": "동작 전에 관찰을 등록하고 동작한 뒤 결과를 기다립니다. 주소가 같은 요청이 여러 종류라면 메서드나 대상 값으로 구별합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "playwright-actionability"
    },
    {
      "type": "related",
      "id": "fetch-status"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Network | Playwright",
      "url": "https://playwright.dev/docs/network",
      "checked": "2026-12-12",
      "scope": "동작 전 응답 관찰 설정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "응답 관찰을 등록하자마자 await로 기다린 다음 버튼을 누르려고 합니다. 왜 멈출 수 있을까요?",
    "answer": "버튼을 눌러야 요청이 시작되는데 대기가 먼저 실행을 막습니다. 관찰을 예약하고 클릭한 뒤 결과를 기다립니다."
  }
}
---

저장 버튼을 누르면 POST로 메모를 보내고 GET으로 목록을 갱신합니다. 둘 다 /notes를 사용합니다. 주소만 검사하면 저장 응답 대신 목록의 성공 응답을 골라 버릴 수 있습니다.

먼저 경로가 /notes이고 요청 방식이 POST인 응답을 기다리는 프로미스를 만듭니다. 아직 그 자리에서 완료를 기다리지 않습니다. 클릭을 실행한 뒤 앞의 프로미스를 기다려 상태를 검사합니다.

클릭 후에야 관찰을 시작하면 빠른 응답을 이미 놓쳤을 수 있습니다. 반대로 응답만 성공하고 목록은 갱신되지 않을 수도 있어 화면에서 새 제목이 보이는지도 확인합니다.
