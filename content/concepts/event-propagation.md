---
{
  "id": "event-propagation",
  "name": "이벤트 전파 순서",
  "aliases": [
    "Event bubbling"
  ],
  "tags": [
    "DOM 이벤트"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "이벤트 전파는 문서 안에서 발생한 사건이 대상까지 내려가고 종류에 따라 조상으로 다시 올라오는 과정입니다.",
  "summary": "캡처 단계의 수신기는 대상에 닿기 전에 사건을 봅니다. 버블링하는 이벤트라면 대상 처리 뒤 조상에서도 같은 사건을 받을 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "html-button"
    },
    {
      "type": "related",
      "id": "event-target"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "EventTarget: addEventListener() method - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener",
      "checked": "2026-12-12",
      "scope": "캡처 단계와 수신기 등록"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "상자 안 버튼을 누르자 상자의 기록이 먼저 찍혔습니다. 버튼 수신기도 정상이라면 상자 설정에서 무엇을 살펴볼까요?",
    "answer": "상자에 캡처 수신기가 등록됐는지 확인합니다. 조상에서 캡처하면 버튼에 도달하기 전에 먼저 기록할 수 있습니다."
  }
}
---

목록 안에 있는 버튼을 클릭할 때 기록에 ‘목록, 버튼, 목록’이 차례로 찍혔습니다. 세 번 눌렀을 때만 이런 결과가 생기는 것은 아닙니다.

목록에 클릭 수신기 두 개를 둡니다. 하나는 addEventListener의 capture 옵션을 true로 지정하고 다른 하나는 기본 설정을 씁니다. 버튼에도 수신기 한 개를 둡니다.

클릭은 목록을 거쳐 버튼에 도달한 다음 위로 전파됩니다. 목록은 내려갈 때와 올라올 때 한 번씩 기록한 셈입니다. 순서를 추적할 때는 요소 이름과 함께 어느 단계에서 실행했는지도 적습니다.
