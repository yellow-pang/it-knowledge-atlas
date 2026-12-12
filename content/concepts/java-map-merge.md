---
{
  "id": "java-map-merge",
  "name": "Map에 값을 누적하는 merge",
  "aliases": [
    "Map.merge",
    "자바 맵 병합 함수"
  ],
  "tags": [
    "Java",
    "맵 집계"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바 Map의 merge는 기존 값이 없으면 전달한 값을 넣고 기존 값이 있으면 두 값을 함수로 합쳐 저장합니다.",
  "summary": "처음 집계하는 경우와 이미 집계 중인 경우에 어떤 계산이 실행되는지 구별해야 합니다.",
  "relations": [
    {
      "id": "java-compute-if-absent",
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
      "title": "Java SE 17 API · java.util.Map",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html",
      "checked": "2026-12-12",
      "scope": "기존 값 유무에 따라 달라지는 병합 함수 호출과 null 결과의 삭제"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "키에 8이 있고 새 값 3과 (old, n) -> old - n을 전달합니다. 같은 호출을 빈 맵에 하면 각각 무엇이 저장될까요?",
    "answer": "기존 값이 있으면 8에서 3을 뺀 5입니다. 없는 경우에는 함수를 실행하지 않고 3을 그대로 넣습니다."
  }
}
---

도서 대출 목록 ["별", "강", "별"]에서 제목별 건수를 구합니다. 빈 맵에 각 제목을 읽을 때마다 counts.merge(title, 1, Integer::sum)을 실행합니다. 마지막 인수는 정수 두 개를 더하는 함수입니다.

첫 번째 별은 저장된 값이 없어 1을 그대로 등록합니다. 강에도 1이 들어갑니다. 마지막 별은 이전 값 1과 이번 값 1을 더해 2로 갱신합니다. 세 건을 처리했지만 덧셈 함수는 한 번만 실행됩니다.

기존 값이 null이라도 처음 값을 넣는 방식으로 처리합니다. 반대로 두 값을 합치는 함수가 null을 반환하면 키가 삭제됩니다. 숫자 0을 저장하는 동작과 기록을 없애는 동작을 구별합니다.
