---
{
  "id": "object-adapter",
  "name": "어댑터 패턴",
  "aliases": [
    "Adapter Pattern"
  ],
  "tags": [
    "구조 패턴"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "어댑터는 한쪽이 제공하는 인터페이스를 다른 쪽이 기대하는 형태로 변환해 두 구성 요소가 함께 일하게 합니다.",
  "summary": "이름과 인수의 순서뿐 아니라 단위와 오류의 의미까지 맞춰야 합니다. 변환 규칙을 한곳에서 시험할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "coupling-and-cohesion"
    },
    {
      "type": "compare",
      "id": "object-facade"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Adapter",
      "url": "https://refactoring.guru/design-patterns/adapter",
      "checked": "2026-12-12",
      "scope": "호환되지 않는 인터페이스 변환"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "새 배송 API는 무게를 그램으로 받지만 주문 화면은 킬로그램을 전달합니다. 어댑터의 책임은 무엇인가요?",
    "answer": "기존 호출 규약을 유지하면서 유효한 무게를 그램으로 바꿉니다. 소수점과 반올림, 오류 처리 기준도 맞춥니다."
  }
}
---

날씨 앱은 관측소 번호를 주면 섭씨 온도를 받는다고 가정합니다. 새 센서는 장치 코드로 조회해야 하며 화씨로 값을 돌려줍니다. 그래프와 알림 기능이 각각 변환하면 서로 다른 결과를 낼 수 있습니다.

기존 온도 조회 규약을 구현하는 어댑터를 둡니다. 관측소 번호를 장치 코드로 바꿔 센서에 요청하고 화씨 값에서 32를 뺀 뒤 5를 곱해 9로 나눕니다. 화씨 68도는 섭씨 20도가 됩니다.

센서가 측정 실패를 숫자 하나로 표시한다면 변환 전에 오류를 확인합니다. 실패값을 그대로 환산하면 그럴듯한 온도로 보일 수 있습니다.
