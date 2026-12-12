---
{
  "id": "polymorphism",
  "name": "다형성과 덕 타이핑",
  "aliases": [
    "다형성",
    "덕 타이핑",
    "Polymorphism",
    "Duck Typing"
  ],
  "tags": [
    "Python",
    "객체지향",
    "인터페이스",
    "메서드 호출",
    "정보처리기사 학습",
    "프로그래밍기능사 학습",
    "정보처리기능사 학습"
  ],
  "domains": [
    "programming"
  ],
  "definition": "다형성은 같은 방식으로 요청해도 그 요청을 받는 객체에 따라 서로 다른 구현이 동작할 수 있는 성질입니다.",
  "summary": "파이썬의 덕 타이핑은 객체가 필요한 동작을 제공하는지에 초점을 둡니다. 서로 다른 클래스의 객체라도 인수와 결과의 의미를 맞추면 같은 호출 코드에 전달할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "method-overriding"
    },
    {
      "type": "related",
      "id": "dependency-injection"
    },
    {
      "type": "related",
      "id": "unit-test"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3.14 · Glossary · duck typing",
      "url": "https://docs.python.org/3.14/glossary.html",
      "checked": "2026-12-12",
      "scope": "객체의 구체적 타입을 따로 검사하지 않고 공통 메서드나 속성을 사용하는 방식과 다형성"
    },
    {
      "title": "Python 3 · 9.5 Inheritance",
      "url": "https://docs.python.org/3/tutorial/classes.html",
      "checked": "2026-12-12",
      "scope": "기반 클래스에서 메서드를 찾는 순서와 파생 클래스의 메서드 재정의"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명·예시·회상 문답을 작성하고 공식 문서와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "파이썬에서 운임 계산 함수는 policy.fee(2)를 호출해 정수 원 단위의 요금을 받습니다. 한 정책은 정수 3000을, 다른 정책은 문자열 \"무료\"를 반환합니다. 둘 다 fee를 제공하는데도 운임 합계가 실패할 수 있는 이유와 수정 방법은 무엇인가요?",
    "answer": "호출은 가능해도 정수 합계에 문자열을 더할 수 없습니다. 무료 정책도 정수 0을 반환하게 하고 화면에 표시할 때만 \"무료\"로 바꾸면 합산 코드는 두 정책을 같은 방식으로 처리합니다."
  }
}
---

쇼핑몰의 배송비 계산 함수가 파이썬 코드로 def cost(policy, kg): return policy.fee(kg)라고 적혀 있습니다. policy는 배송 정책을 담은 객체이고 kg에는 무게를 정수 킬로그램 단위로 넣습니다.

정액 정책은 무게와 관계없이 3천 원을 반환합니다. 무게별 정책은 킬로그램당 1천 원을 받습니다. 두 정책이 모두 fee라는 메서드로 무게를 받고 원 단위 정수를 돌려준다고 합시다.

2kg 물건을 맡기면 정액 정책은 3000, 무게별 정책은 2000을 돌려줍니다. cost 안에 정책 이름을 검사하는 조건문이 없어도 전달된 객체에 따라 맞는 메서드가 실행됩니다.

이 예의 두 클래스는 배송 정책을 정의한 공통 부모 없이도 동작할 수 있습니다. 새 정책을 넣을 때는 메서드 이름과 받는 인수뿐 아니라 반환하는 값의 단위까지 확인해야 합계 계산도 일관되게 처리됩니다.
