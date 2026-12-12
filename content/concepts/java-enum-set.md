---
{
  "id": "java-enum-set",
  "name": "열거형 집합의 범위와 순서",
  "aliases": [
    "Java EnumSet",
    "열거 상수 집합"
  ],
  "tags": [
    "Java",
    "열거형"
  ],
  "domains": [
    "programming"
  ],
  "definition": "EnumSet은 하나의 자바 열거형에 선언된 상수들 중 일부를 모아 두는 집합입니다.",
  "summary": "허용할 후보를 열거형으로 제한하고 선택된 항목은 선언 순서에 맞춰 읽을 수 있습니다.",
  "relations": [
    {
      "id": "set",
      "type": "prerequisite"
    },
    {
      "id": "java-tree-set",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.EnumSet",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/EnumSet.html",
      "checked": "2026-12-12",
      "scope": "단일 열거형의 집합과 선언 순서 순회 및 범위 지정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "월부터 일까지 순서대로 선언한 열거형에서 range로 금요일부터 일요일까지 선택하면 어떤 요일이 들어갈까요?",
    "answer": "금요일, 토요일, 일요일입니다. 끝값인 일요일도 집합에 포함됩니다."
  }
}
---

수업 단계를 나타내는 Stage에 INTRO, PRACTICE, REVIEW를 이 순서로 선언합니다. 보충 수업은 복습과 도입만 진행하기로 하고 EnumSet.of(Stage.REVIEW, Stage.INTRO)를 만듭니다.

집합을 순회하면 INTRO가 먼저 나오고 REVIEW가 뒤따릅니다. 뒤에서부터 골랐더라도 열거형의 선언 순서를 따르기 때문입니다. INTRO를 다시 넣어도 원소가 하나 더 생기지는 않습니다.

EnumSet.range(Stage.INTRO, Stage.PRACTICE)로 연속된 두 단계를 고를 수도 있습니다. 양 끝이 모두 포함됩니다. 나중에 둘 사이에 새 상수를 선언하면 범위에도 들어오므로 명시한 항목만 유지할 요구가 있다면 of를 사용합니다.
