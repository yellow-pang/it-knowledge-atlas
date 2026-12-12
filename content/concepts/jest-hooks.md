---
{
  "id": "jest-hooks",
  "name": "테스트 전후의 준비와 정리",
  "aliases": [
    "beforeEach",
    "afterEach"
  ],
  "tags": [
    "테스트 격리"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "Jest의 준비와 정리 훅은 각 테스트 또는 묶음의 실행 경계에 맞춰 공통 작업을 수행합니다.",
  "summary": "beforeEach와 afterEach는 개별 사례마다 실행됩니다. 함께 써도 되는 자원과 사례별로 다시 만들어야 할 상태를 나눕니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "unit-test"
    },
    {
      "type": "related",
      "id": "jest-mock-cleanup"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Setup and Teardown · Jest",
      "url": "https://jestjs.io/docs/setup-teardown",
      "checked": "2026-12-12",
      "scope": "실행 단위와 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "beforeAll에서 한 번 만든 객체를 첫 테스트가 수정합니다. 둘째 테스트의 시작 상태를 보장하려면 무엇을 바꿀까요?",
    "answer": "변경되는 객체는 beforeEach에서 새로 만들거나 각 사례가 끝날 때 상태를 확실히 복구합니다. 한 번 준비하는 것만으로는 부족합니다."
  }
}
---

장바구니 테스트 하나는 상품을 두 개 넣고 수량을 확인합니다. 다른 하나는 처음 열었을 때 비어 있는지 봅니다. 같은 배열을 공유하면 실행 순서에 따라 두 번째 결과가 달라집니다.

beforeEach에서 빈 장바구니를 새로 만듭니다. 테스트가 등록한 수신기는 afterEach에서 제거합니다. 준비와 정리가 비동기라면 끝날 때까지 기다릴 수 있도록 프로미스를 반환합니다.

공통 연결처럼 만드는 비용이 큰 자원은 묶음 전체에서 재사용할 수도 있습니다. 그러나 연결을 공유해도 각 사례가 기록한 주문은 다음 사례에 섞이지 않아야 합니다. 생성 비용과 상태의 수명을 따로 봅니다.
