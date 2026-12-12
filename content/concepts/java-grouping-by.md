---
{
  "id": "java-grouping-by",
  "name": "키별 항목 묶기",
  "aliases": [
    "Collectors.groupingBy",
    "자바 스트림 그룹화"
  ],
  "tags": [
    "Java",
    "스트림 수집"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Collectors.groupingBy는 각 항목에서 분류 기준을 계산하고 같은 기준을 가진 항목을 하나의 그룹에 모읍니다.",
  "summary": "분류해 모을 값이 목록인지 건수인지에 따라 그룹 안에서 실행할 수집 방법을 선택합니다.",
  "relations": [
    {
      "id": "java-stream-terminal",
      "type": "prerequisite"
    },
    {
      "id": "java-compute-if-absent",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.stream.Collectors",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/Collectors.html",
      "checked": "2026-12-12",
      "scope": "분류 함수의 결과를 키로 하는 그룹과 하위 수집기의 집계"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "지역 이름으로 묶고 counting을 사용했습니다. 입력이 전부 제주라면 부산 키의 값으로 자동으로 0이 들어갈까요?",
    "answer": "부산에 해당하는 입력이 없으므로 키도 생기지 않습니다. 모든 지역을 출력할 때 빠진 키에는 따로 0을 표시할 수 있습니다."
  }
}
---

전시 제목 ["산", "구름", "강"]을 글자 수별로 찾습니다. 제목 스트림에서 collect(Collectors.groupingBy(String::length))를 실행하면 정수 길이가 키이고 해당 길이의 제목 목록이 값인 맵을 얻습니다.

키 1에는 산과 강이 입력 순서로 모이고 키 2에는 구름이 들어갑니다. 해당 제목이 없는 3은 맵에 자동으로 생기지 않습니다. 키 자체도 항상 길이순으로 순회된다고 가정할 수 없습니다.

몇 편인지에만 관심이 있다면 groupingBy의 두 번째 인수로 Collectors.counting()을 넘길 수 있습니다. 이때 각 키에는 제목 목록 대신 건수가 담깁니다. 결과를 보여 줄 화면에 어떤 자료가 필요한지 먼저 살펴봅니다.
