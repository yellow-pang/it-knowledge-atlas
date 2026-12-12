---
{
  "id": "class-instance",
  "name": "클래스와 인스턴스",
  "aliases": [
    "클래스",
    "인스턴스",
    "Class and Instance"
  ],
  "tags": [
    "Python",
    "객체지향",
    "메서드",
    "self",
    "인스턴스 변수",
    "정보처리기사 학습",
    "프로그래밍기능사 학습",
    "정보처리기능사 학습"
  ],
  "domains": [
    "programming"
  ],
  "definition": "클래스는 객체가 가질 데이터와 동작을 정의하며, 그 클래스로 만든 개별 객체를 인스턴스라고 합니다.",
  "summary": "같은 방식으로 동작하는 계수기 두 개도 서로 다른 수를 기억할 수 있습니다. 메서드는 함께 쓰되 현재 수는 각 인스턴스에 따로 두면 됩니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "function-parameters-return"
    },
    {
      "type": "related",
      "id": "information-hiding"
    },
    {
      "type": "related",
      "id": "list-aliasing-copy"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · 9.3 A First Look at Classes",
      "url": "https://docs.python.org/3/tutorial/classes.html",
      "checked": "2026-12-12",
      "scope": "인스턴스 생성과 초기화, 메서드의 첫 인수, 인스턴스 변수와 클래스 변수"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명·예시·회상 문답을 작성하고 공식 문서와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "주문마다 새 파이썬 객체를 만듭니다. 상품 목록을 모든 주문이 공유하는 클래스 변수 하나에 두고 한 주문에서 목록에 상품을 추가하면 어떤 문제가 생기나요? 주문별 목록은 어떻게 만들까요?",
    "answer": "같은 목록을 참조하는 다른 주문에서도 그 상품이 보입니다. 각 주문을 초기화하는 __init__에서 self.items = []로 새 리스트를 만들어 인스턴스마다 따로 둡니다."
  }
}
---

전시관의 동문과 서문에 입장 인원을 세는 계수기가 하나씩 있습니다. 두 계수기는 사람 한 명이 지날 때마다 1을 더하지만 동문을 통과해도 서문의 수는 바뀌지 않아야 합니다.

파이썬에서 Counter 클래스를 정의하고 인스턴스를 초기화하는 __init__ 메서드에 self.count = 0을 적습니다. 메서드는 객체를 통해 호출하는 함수이고 이 예에서 self는 호출 대상인 인스턴스를 가리킵니다.

이 클래스의 enter 메서드에는 self.count = self.count + 1을 적습니다. east = Counter()와 west = Counter()를 각각 실행해 별개의 인스턴스를 만듭니다.

east.enter()를 두 번, west.enter()를 한 번 호출하면 east.count는 2이고 west.count는 1입니다. 같은 enter 안에서 어느 count가 바뀔지는 메서드를 호출할 때 점 앞에 놓인 객체를 따라가면 알 수 있습니다.

반면 클래스 본문에서 items = []로 목록을 한 번만 만들고 인스턴스에 같은 이름의 속성을 따로 두지 않으면 모두 같은 목록을 봅니다. 한 객체가 이 목록에 항목을 추가하면 다른 객체에서도 보입니다.
