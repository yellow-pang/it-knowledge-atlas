---
{
  "id": "observer-pattern",
  "name": "옵서버 패턴",
  "aliases": [
    "Observer Pattern"
  ],
  "tags": [
    "행동 패턴"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "옵서버 패턴은 한 객체의 변화를 알고 싶은 대상들이 구독을 등록하고 변화가 생기면 통지를 받는 구조입니다.",
  "summary": "발행자는 구독자의 세부 처리 방법을 몰라도 됩니다. 언제 알리고 언제 구독을 끊을지 정해야 중복 처리와 불필요한 참조를 줄일 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "coupling-and-cohesion"
    },
    {
      "type": "related",
      "id": "event-propagation"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Observer",
      "url": "https://refactoring.guru/design-patterns/observer",
      "checked": "2026-12-12",
      "scope": "구독과 변경 알림"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "화면에 세 번 들어갔다 나온 뒤 같은 알림이 세 번씩 나타납니다. 무엇부터 볼까요?",
    "answer": "한 번의 변경에 구독자가 중복 등록됐는지 확인합니다. 화면을 떠날 때 이전 구독을 해제하는지도 점검합니다."
  }
}
---

재고 수량이 1에서 0으로 바뀌었습니다. 상품 화면은 품절로 표시하고 발주 화면은 보충 목록에 추가해야 합니다. 재고 객체가 두 화면의 구체적인 함수를 알면 새 화면이 생길 때마다 수정해야 합니다.

재고 변경을 받을 공통 규약을 둡니다. 두 화면은 관심 있는 동안 구독하고 수량 변경을 받으면 각자 화면에 필요한 일을 합니다. 새 통계 화면도 같은 규약으로 등록할 수 있습니다.

화면을 열 때마다 등록하고 닫을 때 해제하지 않으면 이미 닫힌 화면의 처리도 남을 수 있습니다. 구독자의 생명주기와 알림 중 다시 값이 바뀌는 경우를 확인합니다.
