---
{
  "id": "js-has-own",
  "name": "객체가 직접 가진 속성 확인",
  "aliases": [
    "Object.hasOwn",
    "자체 속성 검사"
  ],
  "tags": [
    "JavaScript",
    "객체 속성"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Object.hasOwn은 지정한 속성이 객체 자신에게 있으면 참을 돌려주는 자바스크립트 함수입니다.",
  "summary": "속성값을 읽는 동작과 속성의 존재를 검사하는 동작은 서로 다른 질문에 답합니다.",
  "relations": [
    {
      "id": "js-destructuring",
      "type": "prerequisite"
    },
    {
      "id": "js-object-spread",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Object.hasOwn",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn",
      "checked": "2026-12-12",
      "scope": "직접 가진 속성과 상속한 속성, 값이 undefined인 속성의 판정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "빈 객체 {}에 대해 \"toString\" in obj와 Object.hasOwn(obj, \"toString\")의 결과는 무엇인가요?",
    "answer": "기본 프로토타입에서 물려받아 첫 결과는 참입니다. 객체 자체에 정의한 속성은 없어 둘째 결과는 거짓입니다."
  }
}
---

설정 변경 객체에서 color라는 항목이 없으면 기존 색을 유지하고, color 값으로 undefined를 명시했으면 색을 초기화한다는 규칙을 정했습니다. 객체가 비었을 때와 {color: undefined}를 보냈을 때 모두 patch.color의 결과는 undefined입니다.

Object.hasOwn(patch, "color")를 먼저 실행하면 두 번째 경우에만 참이므로 변경 요청을 구별할 수 있습니다. 값이 null이나 false여도 속성이 있으면 참입니다.

"color" in patch도 존재 여부를 조사하지만 상속받은 속성까지 포함합니다. 일반 객체에서 toString처럼 물려받은 이름을 사용자가 직접 작성했다고 오해하지 않으려면 검사 범위를 확인합니다.
