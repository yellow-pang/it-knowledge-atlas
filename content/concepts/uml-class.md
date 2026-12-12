---
{
  "id": "uml-class",
  "name": "클래스 다이어그램",
  "aliases": [
    "Class Diagram"
  ],
  "tags": [
    "UML"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "클래스 다이어그램은 시스템의 객체를 유형별로 나누고 속성, 연산, 유형 사이의 관계를 표현하는 UML 구조도입니다.",
  "summary": "연결선 양끝에 표시한 다중성은 반대편 객체 하나에 몇 개가 연결될 수 있는지를 뜻합니다. 자료 예시를 넣어 양방향으로 읽어 봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "software-architecture"
    },
    {
      "type": "related",
      "id": "uml-sequence"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Class Diagram syntax and features",
      "url": "https://plantuml.com/class-diagram",
      "checked": "2026-12-12",
      "scope": "구조와 관계 및 다중성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "주문 한 건에 적어도 하나의 주문 항목이 필요합니다. 주문에서 바라본 항목 쪽 다중성은 무엇일까요?",
    "answer": "1..*로 표시합니다. 0..*라고 쓰면 항목이 없는 주문까지 허용하는 의미가 됩니다."
  }
}
---

학교에서 학생은 동아리 여러 곳에 가입할 수 있고 동아리도 학생을 여러 명 받습니다. 아직 가입하지 않은 학생까지 표현하려면 동아리 쪽의 다중성에 0이 허용돼야 합니다.

가입일을 기록하려고 학생의 속성으로 하나만 두면 두 번째 동아리에 가입했을 때 첫 날짜를 잃습니다. 학생과 동아리를 잇는 가입이라는 클래스를 만들고 그 안에 가입일을 둡니다.

가입 한 건은 학생 한 명과 동아리 한 곳에 연결됩니다. 학생 한 명에게는 가입이 0건 이상 있을 수 있습니다. 같은 동아리에 중복 가입하지 못한다는 규칙은 이런 수량만으로 표현되지 않아 추가 조건으로 적습니다.
