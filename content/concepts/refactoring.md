---
{
  "id": "refactoring",
  "name": "리팩터링",
  "aliases": [
    "Refactoring",
    "리팩토링",
    "코드 리팩터링"
  ],
  "tags": [
    "함수 추출",
    "중복 제거",
    "관찰 가능한 동작"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "리팩터링은 밖에서 관찰할 수 있는 동작을 유지하면서 코드를 이해하고 수정하기 쉽도록 내부 구조를 다듬는 작업입니다.",
  "summary": "여러 화면이 똑같이 계산하던 복습일을 한 함수에서 계산하도록 옮길 수 있습니다. 옮기면서 복습 간격까지 바꾸면 사용자가 받는 결과도 달라지므로 두 변경을 구분해 확인합니다.",
  "relations": [
    {
      "type": "related",
      "id": "regression-testing"
    },
    {
      "type": "related",
      "id": "coupling-and-cohesion"
    },
    {
      "type": "related",
      "id": "git-commit"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Martin Fowler · Refactoring",
      "url": "https://refactoring.com/",
      "checked": "2026-12-12",
      "scope": "외부 동작 보존과 작은 단위의 내부 구조 변경"
    },
    {
      "title": "Martin Fowler · Extract Function",
      "url": "https://refactoring.com/catalog/extractFunction.html",
      "checked": "2026-12-12",
      "scope": "원래 코드 일부를 이름 있는 함수로 분리하는 전후 예시"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 화면에서 같은 규칙으로 ‘기억남’의 복습일을 7일 뒤로 계산합니다. 계산을 하나의 함수로 옮기고 복습일을 5일 뒤로 바꿨습니다. 어떤 부분이 리팩터링이며, 두 작업을 어떻게 나누어 확인하면 좋을까요?",
    "answer": "결과를 그대로 유지하며 계산을 한 함수로 모으는 부분이 리팩터링입니다. 먼저 두 화면 모두 7일 뒤가 나오는지 확인합니다. 5일 뒤로 바꾸는 일은 정책 변경이므로 바뀐 기준에 맞춰 별도로 검사합니다."
  }
}
---

오늘 화면과 학습 이력 화면에서 복습 예정일을 각각 계산합니다. 두 화면 모두 같은 규칙을 따라야 하는데 한쪽에서만 규칙을 고치기 쉽습니다.

먼저 현재 두 화면이 보여 주는 결과를 확인합니다. 예를 들어 4월 28일에 ‘기억남’을 고르고 7일 뒤에 다시 본다면 두 화면 모두 5월 5일을 표시해야 합니다.

한 화면에서 날짜 계산 부분을 떼어 내 ‘다음 복습일 계산’이라는 이름의 함수를 만들고 실행 결과를 비교합니다. 같은 규칙을 쓰는 다른 화면에서도 이 함수를 부르게 한 뒤 두 화면을 다시 확인합니다.

이제 7일을 5일로 바꾸면 두 화면의 날짜가 5월 3일로 바뀝니다. 이 변화는 학습자가 볼 수 있는 정책 변경입니다. 구조를 고치는 단계와 분리하면 날짜가 예상과 다를 때 어느 변경부터 점검할지 알기 쉽습니다.
