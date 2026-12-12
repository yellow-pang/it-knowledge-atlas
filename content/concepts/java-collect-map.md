---
{
  "id": "java-collect-map",
  "name": "맵 수집과 중복 키 처리",
  "aliases": [
    "Collectors.toMap",
    "자바 중복 키 병합"
  ],
  "tags": [
    "Java",
    "스트림 수집"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Collectors.toMap은 입력에서 키와 값을 각각 구해 맵을 만들며 같은 키가 반복될 때 적용할 병합 규칙도 지정할 수 있습니다.",
  "summary": "키가 유일해야 하는 상황과 여러 값을 하나로 합쳐야 하는 상황을 나누어 설계합니다.",
  "relations": [
    {
      "id": "java-grouping-by",
      "type": "prerequisite"
    },
    {
      "id": "java-map-merge",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.stream.Collectors",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/Collectors.html",
      "checked": "2026-12-12",
      "scope": "toMap의 두 함수 형식에서 발생하는 중복 키 예외와 병합 함수"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 상품에 판매량 2와 5가 들어옵니다. 합계를 원하면 Integer::max와 Integer::sum 중 무엇을 쓰고 얼마를 얻을까요?",
    "answer": "Integer::sum을 써서 7을 얻습니다. Integer::max는 두 기록 중 큰 값인 5만 남깁니다."
  }
}
---

한 사람이 시험을 여러 번 치를 수 있습니다. 성적 기록에서 수험 번호를 키로 점수를 값으로 뽑으려고 Collectors.toMap(Attempt::id, Attempt::score)를 사용합니다. 같은 번호가 두 번 나오면 IllegalStateException이 발생합니다.

최고 점수 하나만 남겨야 한다면 세 번째 인수에 Integer::max를 더합니다. 31번에 72점과 88점이 들어오면 두 점수 중 88점이 남습니다. 입력 순서를 거꾸로 바꿔도 최고 점수는 같습니다.

점수 이력 자체가 필요한데 병합하면서 하나만 남기면 다른 응시 결과를 복구할 수 없습니다. 이때는 응시자별로 전체 기록을 모으는 groupingBy가 알맞습니다. 중복을 무조건 없애기 전에 키가 반복된 이유를 확인합니다.
