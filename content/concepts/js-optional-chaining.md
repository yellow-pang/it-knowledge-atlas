---
{
  "id": "js-optional-chaining",
  "name": "선택적 연결 연산자",
  "aliases": [
    "Optional chaining",
    "JavaScript 물음표 점 연산자"
  ],
  "tags": [
    "JavaScript",
    "객체 접근"
  ],
  "domains": [
    "programming"
  ],
  "definition": "선택적 연결 연산자 ?.는 접근할 대상이 null이나 undefined라면 그 지점부터 이어진 접근을 멈추고 undefined를 돌려줍니다.",
  "summary": "여러 단계 중 어떤 값이 비어 있을 수 있는지에 맞춰 연산자를 배치합니다.",
  "relations": [
    {
      "id": "js-nullish",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Operators.Optional chaining",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
      "checked": "2026-12-12",
      "scope": "선택적 속성 접근의 단락 평가와 연결이 끊기는 위치"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "배열을 담는 변수 rows가 null이고 i가 0입니다. rows?.[i++]를 실행한 직후 i는 얼마일까요?",
    "answer": "0입니다. 배열 접근을 건너뛰면서 인덱스를 계산하는 식도 실행하지 않습니다."
  }
}
---

배송지를 아직 선택하지 않은 주문도 주문 목록에 표시해야 합니다. order?.address?.city를 사용하면 주문이 비었을 때와 배송지가 비었을 때 모두 undefined를 받고, 뒤에 ?? "미정"을 붙여 표시할 수 있습니다.

order?.address.city는 주문 자체가 비어 있으면 멈춥니다. 주문은 있는데 address만 빠졌다면 일반적인 점 연산으로 undefined의 city를 읽게 되어 TypeError가 납니다.

괄호로 중간 결과를 먼저 확정해도 차이가 생깁니다. (order?.address).city는 주문이 없어도 괄호 밖의 접근을 시도합니다. 연산자가 보호하는 범위는 연속해서 평가하는 부분까지입니다.
