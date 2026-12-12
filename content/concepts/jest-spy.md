---
{
  "id": "jest-spy",
  "name": "기존 함수의 호출 관찰",
  "aliases": [
    "jest.spyOn"
  ],
  "tags": [
    "테스트 격리"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "jest.spyOn은 객체의 특정 메서드 호출을 기록해 어떤 인수로 몇 번 실행됐는지 검사할 수 있게 합니다.",
  "summary": "기본적으로 원래 메서드도 호출됩니다. 실제 효과를 막으려면 실행 내용을 교체해야 하며 검사 뒤에는 원래 구현을 복원합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "jest-mock-function"
    },
    {
      "type": "related",
      "id": "jest-hooks"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "The Jest Object · Jest",
      "url": "https://jestjs.io/docs/jest-object",
      "checked": "2026-12-12",
      "scope": "원본 호출과 복원"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "가격 계산의 실제 결과도 쓰면서 호출 횟수만 보고 싶습니다. 스파이를 붙인 뒤 구현을 꼭 덮어써야 할까요?",
    "answer": "기본 spyOn은 원래 메서드를 호출하며 기록합니다. 실제 계산을 유지하려면 별도의 대체 구현을 넣지 않아도 됩니다."
  }
}
---

영수증을 만들면 알림 모듈의 send가 한 번 호출돼야 합니다. 스파이를 붙였더니 호출 횟수는 확인됐지만 시험용 알림까지 전송되어 버렸습니다.

호출 관찰과 실행 대체는 별개의 동작입니다. 실제 전송 대신 결과만 돌려주는 구현을 지정한 뒤 영수증 번호가 맞게 전달됐는지 검사합니다. 원래 함수가 비동기라면 그 반환 방식도 맞춥니다.

검사가 실패하는 경우까지 고려해 afterEach 같은 정리 단계에서 복원합니다. 이후 사례가 대체 함수를 실제 구현으로 착각하면 전송 기능이 고장 나도 통합 검사가 계속 통과할 수 있습니다.
