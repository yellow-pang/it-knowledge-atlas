---
{
  "id": "factory-method",
  "name": "팩터리 메서드 패턴",
  "aliases": [
    "Factory Method"
  ],
  "tags": [
    "생성 패턴"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "팩터리 메서드는 상위 클래스가 사용하는 객체의 생성을 별도 메서드에 맡겨 하위 클래스에서 구체적인 종류를 정할 수 있게 하는 패턴입니다.",
  "summary": "공통 처리 절차에서는 생성된 객체의 공통 기능만 사용합니다. 어떤 구현을 만들지 결정하는 지점을 하위 클래스에 둡니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "dependency-injection"
    },
    {
      "type": "related",
      "id": "abstract-factory"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Factory Method",
      "url": "https://refactoring.guru/design-patterns/factory-method",
      "checked": "2026-12-12",
      "scope": "생성 메서드와 하위 클래스"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "가져오기 절차는 같고 파일 형식별로 읽기 객체만 달라집니다. 무엇을 하위 클래스에서 바꾸면 될까요?",
    "answer": "읽기 객체를 만드는 메서드를 바꿉니다. 상위 절차는 공통 읽기 기능을 사용해 뒤의 검사와 저장을 진행합니다."
  }
}
---

보고서 전송 프로그램은 대상자를 찾고 문서를 만든 뒤 전송 결과를 기록합니다. 이메일 보고서와 문자 보고서가 다른 부분은 실제 발송을 맡을 객체입니다.

상위 보고서 클래스가 발송기를 만드는 메서드를 호출하고 그 결과에 전송을 요청합니다. 이메일용 하위 클래스는 메일 발송기를, 문자용 하위 클래스는 문자 발송기를 반환합니다. 결과 기록은 두 경우 모두 같은 절차를 거칩니다.

객체를 만드는 함수에 이름을 붙였다고 이 구조가 생기지는 않습니다. 어떤 상위 절차가 그 메서드를 사용하는지, 하위 클래스가 생성 결정을 바꿀 이유가 있는지 확인합니다.
