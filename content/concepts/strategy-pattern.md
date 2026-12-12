---
{
  "id": "strategy-pattern",
  "name": "전략 패턴",
  "aliases": [
    "Strategy Pattern"
  ],
  "tags": [
    "행동 패턴"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "전략 패턴은 같은 목적을 달성하는 여러 알고리즘을 공통 규약으로 분리하고 필요에 따라 골라 쓰게 합니다.",
  "summary": "작업을 요청하는 코드는 계산 절차를 일일이 알지 않아도 됩니다. 어느 전략을 선택할지 정하는 정책과 실제 계산을 구분합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "dependency-injection"
    },
    {
      "type": "compare",
      "id": "state-pattern"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Strategy",
      "url": "https://refactoring.guru/design-patterns/strategy",
      "checked": "2026-12-12",
      "scope": "알고리즘 교체"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "최단 거리와 최소 환승 중 하나로 길을 찾습니다. 사용자의 선택과 실제 경로 계산은 어떻게 나눌까요?",
    "answer": "선택에 맞는 경로 탐색 전략을 정한 뒤 공통된 출발지와 목적지를 전달합니다. 각 전략이 자신의 기준으로 경로를 계산합니다."
  }
}
---

택배비를 계산합니다. 기본 배송은 건당 3천 원이고 묶음 배송은 상자당 5천 원입니다. 상품 세 건이 한 상자에 들어가면 앞의 계산은 9천 원, 뒤는 5천 원입니다.

주문이 건수와 상자 수를 제공하면 각 배송 전략은 같은 방식으로 호출돼 요금을 돌려줍니다. 주문 합계를 구하는 코드는 선택된 전략의 결과를 더합니다. 새 요금제가 생겨도 합계 절차는 유지할 수 있습니다.

상자 수가 결정되지 않은 시점에는 묶음 요금을 확정할 수 없습니다. 입력과 반환값의 의미가 서로 맞는지 확인해야 서로 다른 계산기를 같은 자리에 안전하게 넣을 수 있습니다.
