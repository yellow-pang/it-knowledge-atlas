---
{
  "id": "java-stream-distinct",
  "name": "스트림의 중복 제거 시점",
  "aliases": [
    "Stream.distinct",
    "자바 스트림 고유값"
  ],
  "tags": [
    "Java",
    "스트림"
  ],
  "domains": [
    "programming"
  ],
  "definition": "distinct는 스트림을 흐르는 항목의 동등성을 비교해 중복을 뺀 새 스트림을 구성하는 중간 연산입니다.",
  "summary": "원하는 중복의 단위에 맞춰 변환 연산의 앞이나 뒤에 배치해야 합니다.",
  "relations": [
    {
      "id": "java-stream-terminal",
      "type": "prerequisite"
    },
    {
      "id": "java-hash-contract",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.stream.Stream",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/Stream.html",
      "checked": "2026-12-12",
      "scope": "equals에 기초한 distinct와 순서가 있는 스트림의 첫 항목 보존"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "[\"해\", \"달\", \"바다\"]를 길이로 바꾼 뒤 distinct를 거치면 어떤 값이 남을까요?",
    "answer": "길이는 1, 1, 2이고 중복된 1을 한 번만 남겨 [1, 2]가 됩니다."
  }
}
---

서로 다른 참가자 세 명의 신청 번호는 10, 11, 12이고 거주 도시는 각각 부산, 서울, 부산입니다. 참가자를 신청 번호로 비교하도록 만들었다면 참가자에 distinct를 먼저 적용해도 세 명이 모두 남습니다.

그 뒤에 도시만 꺼내면 여전히 부산이 두 번 나옵니다. 반대로 map으로 도시 문자열을 먼저 꺼내고 distinct를 적용하면 비교 단위가 도시가 되어 부산, 서울만 남습니다.

순서가 있는 스트림에서는 같은 값 중 처음 만난 항목을 보존합니다. 따라서 결과는 서울, 부산처럼 정렬된 순서와 다를 수 있습니다. 순서가 없는 원천이라면 어느 쪽이 먼저 남을지에 의존하지 않는 편이 좋습니다.
