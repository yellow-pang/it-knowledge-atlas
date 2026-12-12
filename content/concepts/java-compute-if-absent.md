---
{
  "id": "java-compute-if-absent",
  "name": "키별 첫 값 계산과 등록",
  "aliases": [
    "Map.computeIfAbsent",
    "자바 맵 지연 초기화"
  ],
  "tags": [
    "Java",
    "맵 초기화"
  ],
  "domains": [
    "programming"
  ],
  "definition": "computeIfAbsent는 값이 없는 키에 대해 함수를 실행하고 계산 결과가 null이 아니면 그 값을 맵에 저장합니다.",
  "summary": "키마다 비어 있는 목록이 필요할 때 처음 등장한 경우에만 새 목록을 만들 수 있습니다.",
  "relations": [
    {
      "id": "java-map-default",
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
      "scope": "키가 없거나 값이 null인 경우의 함수 호출과 계산 결과의 저장"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "처음부터 빈 목록이 저장된 키에 computeIfAbsent를 호출하면 새 목록을 계산할까요?",
    "answer": "빈 목록도 실제 객체이므로 그대로 반환합니다. 목록 길이가 0이라는 이유로 계산 함수를 호출하지 않습니다."
  }
}
---

독서 모임별로 읽은 책을 기록하는 변경 가능한 맵 groups가 있습니다. groups.computeIfAbsent(team, k -> new ArrayList<>()).add(title)로 팀에 맞는 목록을 얻고 새 제목을 넣습니다.

첫 번째 "별" 팀이 오면 함수가 빈 목록을 만들어 맵에 연결합니다. 두 번째로 "별" 팀이 올 때는 저장된 목록을 바로 돌려받아 앞의 책 뒤에 새 제목을 붙입니다. 다른 팀은 또 다른 목록을 받습니다.

키가 있어도 값이 null이면 계산을 시도합니다. 계산 함수마저 null을 돌려주면 사용할 새 목록이 생기지 않으므로 위처럼 곧바로 add를 실행할 수 없습니다. 반환 가능한 값의 범위도 함께 살펴야 합니다.
