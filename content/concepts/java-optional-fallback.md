---
{
  "id": "java-optional-fallback",
  "name": "Optional 기본값의 계산 시점",
  "aliases": [
    "Optional.orElseGet",
    "Optional.orElse"
  ],
  "tags": [
    "Java",
    "지연 계산"
  ],
  "domains": [
    "programming"
  ],
  "definition": "orElseGet은 Optional이 비어 있을 때만 전달받은 함수를 호출해 대체 값을 얻는 메서드입니다.",
  "summary": "대체 값을 구하는 과정에 비용이 들거나 상태를 바꿀 수 있다면 함수가 호출되는 시점을 확인합니다.",
  "relations": [
    {
      "id": "java-optional-map",
      "type": "prerequisite"
    },
    {
      "id": "short-circuit-evaluation",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.Optional",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Optional.html",
      "checked": "2026-12-12",
      "scope": "값이 없을 때만 호출되는 Supplier와 이미 주어진 대체 값의 차이"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "항상 비어 있는 Optional에 비용이 드는 함수를 대체 값으로 줍니다. orElseGet을 쓰면 계산이 생략될까요?",
    "answer": "빈 값이므로 함수 호출이 필요합니다. 계산을 아끼는 경우는 원래 값이 들어 있는 경우입니다."
  }
}
---

사용자가 저장한 별명이 없을 때만 새 별명 번호를 발급합니다. saved가 이미 "봄"을 갖고 있어도 saved.orElse(issueName())은 호출 인수를 준비하면서 issueName()을 먼저 실행합니다. 최종 결과는 "봄"이지만 발급 번호는 하나 소모됩니다.

saved.orElseGet(() -> issueName())은 함수를 넘겨 둡니다. "봄"이 있으면 그 값을 그대로 사용해 번호를 소모하지 않습니다. 비어 있을 때에만 발급 함수를 불러 새 별명을 받습니다.

"고객"처럼 이미 정해진 문자열 하나를 대신 쓰려는 경우라면 orElse("고객")만으로 충분합니다. 두 호출의 결과 문자열만 확인하면 숨은 번호 발급을 놓칠 수 있으므로 테스트에서는 호출 횟수도 확인합니다.
