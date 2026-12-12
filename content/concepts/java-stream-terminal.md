---
{
  "id": "java-stream-terminal",
  "name": "스트림 중간 연산과 최종 연산",
  "aliases": [
    "Java Stream pipeline",
    "스트림 지연 평가"
  ],
  "tags": [
    "Java",
    "스트림"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바 스트림은 데이터 원천에 변환과 선택 규칙을 잇고 최종 연산이 필요한 결과를 계산하도록 구성한 처리 흐름입니다.",
  "summary": "규칙을 연결한 시점과 실제 항목에서 값을 읽는 시점을 나누어 볼 수 있습니다.",
  "relations": [
    {
      "id": "java-list-of",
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
      "title": "Java SE 17 API · java.util.stream.Stream",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/Stream.html",
      "checked": "2026-12-12",
      "scope": "스트림의 지연 실행과 최종 연산에 따른 소모 및 재사용 제약"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 리스트에서 stream()을 두 번 호출해 각 결과에 count를 한 번씩 사용하는 것도 재사용 문제일까요?",
    "answer": "각각 새 스트림을 만들었으므로 같은 스트림을 두 번 소비한 경우와 다릅니다. 원본이 유지되면 두 번 모두 셀 수 있습니다."
  }
}
---

제목 목록 ["별", "구름", "소나기"]에서 두 글자 이상인 제목만 남깁니다. titles.stream().filter(t -> t.length() >= 2)를 변수 longTitles에 연결합니다. 여기까지는 조건을 등록했을 뿐 통과한 제목을 담은 목록이 생기지 않습니다.

longTitles.toList()라는 최종 연산을 요청하면 결과로 ["구름", "소나기"]를 얻습니다. 입력 목록에서 짧은 제목을 지우는 동작은 없으므로 원본에는 세 개가 남습니다.

이미 소비한 longTitles에 count()를 또 호출하면 재사용 문제가 생깁니다. 두 결과가 필요하면 만들어 둔 결과 목록에서 크기를 읽거나 원본에서 새 스트림을 시작합니다. 원천 목록과 한 번 소비한 스트림은 수명이 다릅니다.
