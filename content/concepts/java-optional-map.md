---
{
  "id": "java-optional-map",
  "name": "Optional 안의 값 변환",
  "aliases": [
    "Optional.map",
    "자바 Optional 변환"
  ],
  "tags": [
    "Java",
    "값 변환"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Optional.map은 값이 있으면 함수를 적용해 새 Optional에 결과를 담고 비었으면 계산을 건너뜁니다.",
  "summary": "조회가 성공했을 때만 필요한 처리를 이어 쓰면서 실패에 대한 기본 처리는 마지막으로 미룰 수 있습니다.",
  "relations": [
    {
      "id": "java-optional",
      "type": "prerequisite"
    },
    {
      "id": "function-parameters-return",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.Optional",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Optional.html",
      "checked": "2026-12-12",
      "scope": "빈 Optional에서 변환 생략과 map의 null 결과 및 flatMap"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "빈 문자열을 가진 Optional에 map(String::length)를 적용하면 빈 결과가 되나요?",
    "answer": "문자열이 있으므로 계산을 수행하고 정수 0을 담은 Optional이 됩니다. 빈 결과와는 구별됩니다."
  }
}
---

책을 찾은 결과 book이 Optional<Book>입니다. book.map(Book::title).map(String::length)로 제목의 길이를 구합니다. 책이 있고 제목이 "작은 숲"이면 공백까지 세어 결과는 4가 담긴 Optional입니다.

책을 못 찾았다면 제목을 읽는 함수도 길이를 구하는 함수도 실행되지 않습니다. 책은 찾았지만 title이 null을 돌려줄 때도 첫 map에서 빈 결과가 생겨 두 번째 계산은 건너뜁니다. 최종 결과만으로는 어느 단계에서 비었는지 알 수 없습니다.

제목을 읽는 함수가 처음부터 Optional<String>을 반환한다면 map으로 감쌀 때 한 겹이 더 생깁니다. 이때는 flatMap을 쓰면 함수가 만들어 준 Optional을 그대로 다음 단계에 전달할 수 있습니다.
