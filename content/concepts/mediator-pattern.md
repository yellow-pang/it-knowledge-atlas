---
{
  "id": "mediator-pattern",
  "name": "중재자 패턴",
  "aliases": [
    "Mediator Pattern"
  ],
  "tags": [
    "행동 패턴"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "중재자 패턴은 여러 객체가 서로 직접 지시하던 상호작용 규칙을 별도 조정 객체에 모읍니다.",
  "summary": "각 구성 요소는 자기에게 생긴 일을 알립니다. 여러 요소를 어떤 순서로 바꿀지는 중재자가 결정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "coupling-and-cohesion"
    },
    {
      "type": "compare",
      "id": "observer-pattern"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Mediator",
      "url": "https://refactoring.guru/design-patterns/mediator",
      "checked": "2026-12-12",
      "scope": "구성 요소 간 상호작용 조정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "기간을 고르면 상품 선택지를 좁히고 기존 선택이 사라지면 합계를 지웁니다. 중재자는 무엇을 맡을까요?",
    "answer": "기간 변경에 따라 선택 목록을 갱신하고 유효성을 확인한 다음 합계 표시를 조정하는 순서를 맡습니다."
  }
}
---

배송 양식에서 매장 수령을 고르면 주소 입력을 접고 수령 지점을 활성화하며 배송비를 다시 계산합니다. 주소 칸과 배송 방식 버튼, 금액 표시가 서로를 직접 호출하면 순서를 따라가기 어렵습니다.

배송 방식이 바뀌었다는 사실을 중재자에게 알립니다. 중재자는 주소와 지점의 활성 상태를 정하고 선택값을 계산기로 넘깁니다. 금액 계산 자체는 요금 규칙을 아는 계산기가 맡습니다.

변경을 여러 곳에 알리는 일만 필요하다면 구독 구조로도 충분할 수 있습니다. 중재자에는 함께 맞춰야 하는 요소의 규칙을 두고 관련 없는 계산까지 모이지 않도록 경계를 살핍니다.
