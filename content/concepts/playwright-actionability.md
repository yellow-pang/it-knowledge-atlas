---
{
  "id": "playwright-actionability",
  "name": "사용자 동작 전 준비 검사",
  "aliases": [
    "Actionability"
  ],
  "tags": [
    "Playwright"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "Playwright의 동작 가능성 검사는 클릭 같은 작업을 하기 전에 대상이 실제로 그 동작을 받을 수 있는지 확인하는 절차입니다.",
  "summary": "클릭에서는 요소가 하나로 정해지고 보이며 안정되고 활성 상태여야 합니다. 클릭 지점을 다른 요소가 가리고 있지 않은지도 봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "playwright-locator"
    },
    {
      "type": "related",
      "id": "playwright-retrying-assertion"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Auto-waiting | Playwright",
      "url": "https://playwright.dev/docs/actionability",
      "checked": "2026-12-12",
      "scope": "클릭 전 검사 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "화면에 버튼이 하나 보이는데 선택 결과는 두 개입니다. 몇 초 더 기다리는 것이 먼저일까요?",
    "answer": "먼저 선택 조건이 숨은 복제본까지 가리키는지 봅니다. 의도한 영역과 역할을 지정해 동작 대상을 하나로 좁힙니다."
  }
}
---

주문 버튼의 글씨는 화면에 보입니다. 그런데 버튼 위에 결제 준비용 반투명 덮개가 남아 있습니다. 이때 글씨를 찾는 검사가 통과해도 클릭은 기다리다가 제한 시간에 걸릴 수 있습니다.

실패 기록에서 어떤 요소가 입력을 받았는지 확인합니다. 덮개가 정상적으로 사라져야 한다면 그 과정을 고치고 버튼이 실제로 동작할 때까지 자동 대기가 진행되게 합니다.

강제 클릭으로 일부 검사를 건너뛰면 사용자도 누를 수 있었는지 확인하기 어렵습니다. 버튼을 누른 뒤 저장이 끝난 사실도 별개의 조건이므로 주문 번호나 완료 표시를 이어서 확인합니다.
