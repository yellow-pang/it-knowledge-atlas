---
{
  "id": "playwright-popup",
  "name": "새 창이 열리는 순간 포착",
  "aliases": [
    "Popup event"
  ],
  "tags": [
    "Playwright"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "Playwright의 popup 이벤트는 특정 페이지가 새 창이나 탭을 열었을 때 그 페이지 객체를 제공합니다.",
  "summary": "새 창을 여는 동작 전에 이벤트를 기다릴 준비를 합니다. 창이 생긴 시점과 그 안의 내용이 준비되는 시점은 구별해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "playwright-browser-context"
    },
    {
      "type": "related",
      "id": "playwright-actionability"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Pages | Playwright",
      "url": "https://playwright.dev/docs/pages",
      "checked": "2026-12-12",
      "scope": "팝업과 페이지 이벤트"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "새 창 객체를 받았는데 데이터가 아직 비어 있습니다. 이벤트를 한 번 더 기다려야 할까요?",
    "answer": "창 생성은 끝났습니다. 새 페이지에서 예상한 데이터나 제목이 표시되는지 재시도 가능한 검증으로 기다립니다."
  }
}
---

배송 내역에서 ‘영수증 보기’를 누르면 별도 탭이 열립니다. 원래 페이지에서 영수증 번호를 찾는 테스트는 새 탭이 화면에 보여도 계속 실패합니다.

원래 페이지에서 waitForEvent('popup')의 결과를 받을 준비를 합니다. 버튼을 클릭하고 약속된 새 페이지 객체를 얻은 뒤 그 객체에서 영수증 제목과 주문 번호를 확인합니다.

브라우저 컨텍스트의 페이지 목록에서 마지막 항목만 고르면 동시에 열린 다른 탭을 잘못 고를 수 있습니다. 어느 창이 동작을 시작했는지 안다면 그 창의 이벤트를 기준으로 삼는 편이 명확합니다.
