---
{
  "id": "test-driven-development",
  "name": "테스트 주도 개발",
  "aliases": [
    "Test Driven Development",
    "Test-Driven Development",
    "TDD",
    "테스트 주도 개발법"
  ],
  "tags": [
    "실패와 통과",
    "리팩터링",
    "단위 테스트",
    "Red Green Refactor"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "테스트 주도 개발(TDD)은 원하는 동작을 검사하는 테스트를 먼저 만들고 그 검사를 통과시킨 뒤 코드와 테스트를 다듬는 과정을 반복하며 개발하는 방법입니다.",
  "summary": "아직 없는 동작을 작은 예로 적고 예상한 이유로 실패하는지 확인합니다. 새 검사를 통과하면 이전 검사도 유지되는지 확인하고, 결과를 지키면서 구조를 개선합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "unit-test"
    },
    {
      "type": "related",
      "id": "refactoring"
    },
    {
      "type": "related",
      "id": "continuous-integration"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "ISTQB · CTFL Syllabus v4.0.1",
      "url": "https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf",
      "checked": "2026-12-12",
      "scope": "2.1.3 Testing as a Driver for Software Development의 TDD 순서"
    },
    {
      "title": "Martin Fowler · Test Driven Development",
      "url": "https://martinfowler.com/bliki/TestDrivenDevelopment.html",
      "checked": "2026-12-12",
      "scope": "작은 테스트 목록에서 하나씩 골라 Red, Green, Refactor를 반복하는 방식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "기억 상태와 무관하게 1일을 돌려주는 함수가 있습니다. 새로 ‘기억남’일 때 7일을 주고 ‘다시’일 때는 1일을 유지하려고 합니다. 기존에 ‘다시’ 검사가 있습니다. 실패, 통과, 구조 개선 단계에서 무엇을 할까요?",
    "answer": "‘기억남’은 7일이라는 검사를 추가해 실제 값 1로 실패하는지 봅니다. ‘기억남’에 7을 돌려주도록 고쳐 두 검사를 통과시킵니다. 이어서 기간에 의미 있는 이름을 붙이는 등 구조를 다듬고 두 검사를 다시 실행합니다."
  }
}
---

학습 상태에 따라 다음 복습까지의 일수를 정합니다. 지금 함수는 언제나 1일을 돌려주며 ‘다시’가 1일이라는 테스트만 통과합니다. 새로 합의한 규칙은 ‘기억남’일 때 7일입니다.

먼저 ‘기억남’을 넣으면 7이 나와야 한다고 테스트에 적고 실행합니다. 기대한 7 대신 1이 나오면 새 요구를 구분해 낸 것입니다. 파일을 열 수 없어 실행이 중단됐다면 같은 실패 표시라도 규칙을 검사한 셈이 되지 않습니다.

다음에는 ‘기억남’일 때 7을 돌려주도록 코드를 바꿉니다. 두 검사를 함께 실행합니다. 항상 7을 반환하도록 고쳤다면 새 검사는 통과해도 기존의 ‘다시’ 검사에서 문제가 드러납니다.

두 검사가 모두 통과하면 7이라는 숫자에 뜻이 드러나는 이름을 주는 식으로 구조를 다듬습니다. 다시 실행해 결과가 유지되면 다음 작은 요구로 넘어갑니다. 이 한 바퀴를 실패, 통과, 리팩터링을 뜻하는 Red, Green, Refactor라고 부릅니다.
