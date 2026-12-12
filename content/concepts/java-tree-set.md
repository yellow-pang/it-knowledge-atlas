---
{
  "id": "java-tree-set",
  "name": "TreeSet의 비교와 중복",
  "aliases": [
    "Java TreeSet",
    "정렬 집합의 동등성"
  ],
  "tags": [
    "Java",
    "정렬 집합"
  ],
  "domains": [
    "programming"
  ],
  "definition": "TreeSet은 자바에서 정해진 순서로 항목을 유지하고 비교 결과가 0인 두 항목을 같은 원소로 취급하는 집합입니다.",
  "summary": "표시 순서에만 필요해 보이는 비교 규칙이 원소를 추가할 수 있는지까지 결정합니다.",
  "relations": [
    {
      "id": "java-comparator",
      "type": "prerequisite"
    },
    {
      "id": "set",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.TreeSet",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/TreeSet.html",
      "checked": "2026-12-12",
      "scope": "비교 결과 0과 equals의 일관성이 집합의 동작에 미치는 영향"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "가격으로만 비교하는 TreeSet에 가격이 같은 서로 다른 두 책을 넣으면 크기가 얼마가 될까요?",
    "answer": "처음 비어 있었다면 1입니다. 모두 보존하려면 같은 가격에서 두 책을 구별할 추가 기준이 필요합니다."
  }
}
---

도서 제목을 짧은 순으로 볼 수 있도록 Comparator.comparingInt(String::length)를 TreeSet에 넘겼습니다. "바다"를 넣은 다음 "하늘"을 넣으면 두 번째 add는 거짓을 돌려줍니다.

두 단어의 내용은 다르지만 길이 2끼리 비교한 결과는 0입니다. 이 집합에서 contains("하늘")도 참이 될 수 있습니다. 이렇게 비교 결과와 equals가 어긋나면 일반적인 집합에서 기대하는 동등성 규칙을 지키지 못합니다.

길이가 같을 때 문자열 자체의 순서로 한 번 더 비교하도록 기준을 붙입니다. 그러면 두 제목을 모두 보존하고 똑같은 제목만 중복으로 걸러 낼 수 있습니다. 중복 제목도 필요하면 순서를 정렬한 리스트가 더 적절합니다.
