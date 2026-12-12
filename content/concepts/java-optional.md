---
{
  "id": "java-optional",
  "name": "Optional과 값의 부재",
  "aliases": [
    "Optional.ofNullable",
    "자바 선택적 반환값"
  ],
  "tags": [
    "Java",
    "값의 부재"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Optional은 null이 아닌 값 하나가 있거나 아무 값도 없다는 상태를 나타내는 자바 객체입니다.",
  "summary": "조회 결과가 존재하지 않을 수 있다는 사실을 함수의 반환 타입에 드러낼 수 있습니다.",
  "relations": [
    {
      "id": "java-objects-equals",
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
      "scope": "비어 있는 Optional과 of 및 ofNullable의 null 처리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "Optional.ofNullable(\"\")에 isPresent()를 호출하면 거짓일까요?",
    "answer": "빈 문자열도 실제 문자열 객체이므로 참입니다. 글자가 최소 한 개 있어야 한다는 조건은 별도로 검사합니다."
  }
}
---

학생 번호로 사물함을 찾는 함수의 반환 타입을 Optional<Integer>로 정합니다. 입구에 있는 0번 사물함도 정상적인 번호라서 배정받지 못한 상태를 0으로 기록하면 두 상황이 섞입니다.

기존 함수가 배정 전에는 null을 준다면 Optional.ofNullable(number)로 감쌀 수 있습니다. 0은 실제 값이 들어 있는 상태이고 null은 빈 상태가 됩니다. isPresent()를 호출하면 앞은 참, 뒤는 거짓입니다.

이미 값이 있다고 확신할 때 쓰는 Optional.of에 null을 주면 예외가 납니다. 또 빈 결과를 뜻한다고 Optional을 돌려줄 함수에서 null 자체를 반환하면 호출자는 두 종류의 부재를 모두 확인해야 합니다. 빈 결과는 Optional.empty()로 통일합니다.
