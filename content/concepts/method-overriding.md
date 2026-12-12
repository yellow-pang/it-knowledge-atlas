---
{
  "id": "method-overriding",
  "name": "상속과 메서드 재정의",
  "aliases": [
    "상속",
    "오버라이딩",
    "메서드 재정의",
    "Method Overriding"
  ],
  "tags": [
    "Python",
    "객체지향",
    "부모 클래스",
    "자식 클래스",
    "정보처리기사 학습",
    "프로그래밍기능사 학습",
    "정보처리기능사 학습"
  ],
  "domains": [
    "programming"
  ],
  "definition": "상속은 기존 클래스를 바탕으로 새 클래스를 정의하는 방법이고, 메서드 재정의는 자식 클래스가 물려받은 메서드와 같은 이름으로 동작을 새로 구현하는 것입니다.",
  "summary": "부모가 작성한 메서드 안에서도 호출 대상이 자식 인스턴스라면 자식이 재정의한 동작이 선택될 수 있습니다. 코드를 작성한 위치와 실제 호출 대상을 함께 봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "class-instance"
    },
    {
      "type": "related",
      "id": "unit-test"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · 9.5 Inheritance",
      "url": "https://docs.python.org/3/tutorial/classes.html",
      "checked": "2026-12-12",
      "scope": "기반 클래스에서 메서드를 찾는 순서와 파생 클래스의 메서드 재정의"
    },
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
    "question": "파이썬에서 부모의 price()는 500을 반환하고 total()은 self.price() * 2를 반환합니다. 자식은 price()만 재정의해 300을 반환합니다. 부모와 자식 인스턴스에서 각각 total()을 실행하면 어떤 값이 나오나요?",
    "answer": "부모는 500을 두 배로 한 1000, 자식은 300을 두 배로 한 600을 돌려줍니다. total은 부모에게서 물려받았지만 내부의 self가 자식 인스턴스이면 자식의 price가 실행됩니다."
  }
}
---

도서 대출 기간을 계산하는 파이썬 클래스 Loan을 만듭니다. days 메서드는 14를 반환하고, 연장 후 전체 기간을 구하는 extended 메서드는 return self.days() + 7을 실행합니다.

단기 대출용 ShortLoan은 Loan을 상속합니다. 연장 일수는 똑같지만 처음 빌려주는 기간이 짧습니다. 그래서 ShortLoan에서 days 메서드만 다시 정의해 3을 반환하게 합니다.

item = ShortLoan()으로 만든 객체에서 item.extended()를 호출합니다. ShortLoan 자체에 extended가 없으므로 부모인 Loan에 정의된 메서드를 실행합니다.

이때 self는 여전히 item입니다. 따라서 self.days()는 ShortLoan의 구현을 찾아 3을 반환합니다. 여기에 7을 더한 전체 기간은 10일입니다. Loan으로 만든 일반 대출 객체에 같은 요청을 하면 14에 7을 더해 21일이 됩니다.
