---
{
  "id": "dependency-injection",
  "name": "의존성 주입",
  "aliases": [
    "Dependency Injection",
    "DI",
    "생성자 주입"
  ],
  "tags": [
    "테스트 대역",
    "시계",
    "Spring",
    "의존 객체"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "의존성 주입은 어떤 객체가 일을 하는 데 필요한 다른 객체를 외부에서 마련해 전달하는 방식입니다.",
  "summary": "복습일 계산기가 시계에서 오늘 날짜를 읽는다면 실제 시계와 날짜를 고정한 시험용 시계를 바꿔 끼울 수 있습니다. 실제 날짜가 월말이 될 때까지 기다리지 않고도 달이 바뀌는 사례를 시험할 수 있습니다.",
  "relations": [
    {
      "type": "related",
      "id": "unit-test"
    },
    {
      "type": "related",
      "id": "coupling-and-cohesion"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Spring Framework · Dependency Injection",
      "url": "https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html",
      "checked": "2026-12-12",
      "scope": "Dependency Injection과 Constructor-based Dependency Injection의 외부 의존 객체 전달 방식과 테스트 대체 가능성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "계산기가 오늘의 다음 날을 알려 줍니다. 2028년 2월 28일과 2027년 2월 28일을 오늘로 가정해 시험하려면 어떤 객체를 주입하고 각각 언제가 나와야 할까요? 실제 시계와 연결한 동작도 확인됐나요?",
    "answer": "오늘 날짜를 지정한 값으로 돌려주는 시험용 시계를 전달합니다. 윤년인 2028년에는 2월 29일, 2027년에는 3월 1일이 나와야 합니다. 시험용 시계만 썼으므로 실제 시계와의 연결은 따로 확인합니다."
  }
}
---

오늘 날짜에 하루를 더해 복습일을 정합니다. 계산기 코드 안에서 컴퓨터 시계를 직접 찾아 읽으면 오늘이 2월 28일일 때의 동작을 원하는 순간에 확인하기 어렵습니다.

계산기를 만들 때 “오늘은 며칠인가”에 답할 시계를 외부에서 전달해 봅시다. 새 객체를 만들 때 필요한 값을 받는 부분을 생성자라고 합니다. 이곳을 통해 시계를 넘기는 방식이 생성자 주입입니다.

보통은 현재 날짜를 읽는 시계를 전달합니다. 테스트에서는 날짜를 미리 정해 둔 시계를 전달합니다. 계산기는 어느 쪽인지 판단할 필요 없이 같은 방법으로 오늘 날짜를 묻습니다.

이 방법은 계산 규칙 자체를 바꾸지 않고도 여러 날짜를 시험하게 해 줍니다. 다만 실제 시계가 학습자의 지역 날짜를 올바르게 돌려주는지 확인하려면 실제 시계와 함께 실행하는 검사도 필요합니다.
