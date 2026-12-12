---
{
  "id": "state-pattern",
  "name": "상태 패턴",
  "aliases": [
    "State Pattern"
  ],
  "tags": [
    "행동 패턴"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "상태 패턴은 객체가 현재 상태에 따라 달리 수행할 행동을 상태별 객체에 맡기는 방식입니다.",
  "summary": "같은 요청도 상태에 따라 결과와 다음 상태가 달라집니다. 허용된 전이와 금지된 동작을 함께 확인해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "uml-state-machine"
    },
    {
      "type": "compare",
      "id": "strategy-pattern"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "State",
      "url": "https://refactoring.guru/design-patterns/state",
      "checked": "2026-12-12",
      "scope": "내부 상태와 행동 변경"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "반납 전에는 연장할 수 있고 반납 뒤에는 같은 요청을 거절합니다. 요금 계산 전략을 고르는 일과 어떤 점이 다를까요?",
    "answer": "현재의 대출 상태와 이전 사건에 따라 요청 가능 여부가 정해집니다. 상태 패턴은 이 행동과 다음 상태의 관계를 다룹니다."
  }
}
---

문서 편집기에 저장과 발행 버튼이 있습니다. 초안에서는 내용을 고칠 수 있고 발행을 요청하면 검토 대기로 넘어갑니다. 검토 대기에서 다시 발행을 요청해도 새 검토 건을 만들면 안 됩니다.

문서는 현재 상태에 요청을 전달합니다. 초안 상태는 발행 요청을 받아 검토를 등록하고 상태를 바꿉니다. 검토 대기 상태는 같은 요청에 이미 검토 중임을 알립니다.

상태별로 저장과 발행 조건이 여러 함수에 흩어질 때 이런 구성이 도움이 됩니다. 단순한 두 상태의 한 가지 조건뿐이라면 먼저 전이표로 규칙을 확인하고 클래스 분리가 정말 필요한지 판단합니다.
