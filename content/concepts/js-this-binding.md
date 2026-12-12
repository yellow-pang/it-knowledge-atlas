---
{
  "id": "js-this-binding",
  "name": "호출 방식과 this의 결정",
  "aliases": [
    "자바스크립트 this",
    "화살표 함수의 this"
  ],
  "tags": [
    "JavaScript",
    "함수 호출"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바스크립트의 일반 함수에서 this는 함수를 어떤 대상과 함께 호출했는지에 따라 정해지는 값입니다.",
  "summary": "같은 함수를 다른 객체에 붙여 쓰거나 콜백으로 넘기면 this로 읽는 값이 달라질 수 있습니다.",
  "relations": [
    {
      "id": "js-closure",
      "type": "prerequisite"
    },
    {
      "id": "class-instance",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Operators.this",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this",
      "checked": "2026-12-12",
      "scope": "일반 메서드 호출의 수신 객체와 화살표 함수의 상위 this"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "일반 함수인 team.score를 other.score에 대입하고 other.score()를 호출했습니다. 이때 this.points는 누구의 값인가요?",
    "answer": "other를 통해 메서드를 호출했으므로 other.points를 읽습니다. 처음 함수를 가져온 곳이 team이었다는 사실은 영향을 주지 않습니다."
  }
}
---

두 매장 a와 b에 각각 name 속성으로 "동쪽"과 "서쪽"이 있습니다. this.name을 반환하는 일반 함수 하나를 두 매장 모두의 label 속성으로 연결합니다.

a.label()을 실행하면 점 앞의 a가 호출 대상이므로 "동쪽"이 나옵니다. b.label()은 "서쪽"입니다. const f = a.label로 분리해 엄격 모드의 일반 함수를 f()로 호출하면 this가 undefined여서 name을 읽을 수 없습니다.

화살표 함수는 자신을 둘러싼 범위의 this를 사용합니다. 매장 메서드 안에서 () => this.name을 만들어 돌려주면 나중에 그 함수를 따로 호출해도 메서드가 실행될 때의 매장을 참조합니다.
