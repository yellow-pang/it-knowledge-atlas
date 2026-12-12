---
{
  "id": "extract-variable",
  "name": "변수 추출",
  "aliases": [
    "Extract Variable"
  ],
  "tags": [
    "리팩터링"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "변수 추출은 복잡한 표현식의 일부를 의미 있는 이름에 담고 원래 자리에서 그 이름을 사용하도록 바꾸는 기법입니다.",
  "summary": "읽는 사람이 수식을 해석하기 전에 계산의 목적을 알게 합니다. 원래 값을 계산하던 시점과 횟수가 바뀌지 않는지도 살펴야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "refactoring"
    },
    {
      "type": "related",
      "id": "extract-function"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Extract Variable",
      "url": "https://refactoring.com/catalog/extractVariable.html",
      "checked": "2026-12-12",
      "scope": "계산 일부에 이름 부여"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "주문할 때만 실행하던 번호 발급식을 반복문 앞으로 빼서 변수에 담았습니다. 어떤 위험이 생길까요?",
    "answer": "주문마다 새로 받아야 하는 번호를 한 번만 발급받아 여러 주문에서 공유할 수 있습니다. 계산 횟수를 보존해야 합니다."
  }
}
---

정가 2만 원인 상품 세 개에 10퍼센트 할인을 적용하고 배송비 3천 원을 더합니다. 곱셈과 뺄셈이 한 줄에 섞이면 어떤 금액을 기준으로 할인하는지 한눈에 알기 어렵습니다.

상품 합계 6만 원과 할인액 6천 원을 각각 이름 붙인 변수로 둡니다. 최종 금액은 상품 합계에서 할인액을 빼고 배송비를 더한 5만 7천 원입니다. 배송비가 할인 대상에서 빠진 사실도 드러납니다.

회원일 때만 실행하던 조회를 조건문 밖의 변수로 옮기면 비회원에게도 실행됩니다. 이름을 붙이는 과정에서도 값이 필요한 위치와 계산 시점은 유지해야 합니다.
