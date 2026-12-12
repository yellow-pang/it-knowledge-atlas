---
{
  "id": "java-map-default",
  "name": "Map의 대체 조회와 null",
  "aliases": [
    "Map.getOrDefault",
    "자바 맵 기본값"
  ],
  "tags": [
    "Java",
    "맵 조회"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바 Map의 getOrDefault는 키가 등록돼 있으면 연결된 값을 주고 등록되지 않았을 때만 지정한 대체 값을 줍니다.",
  "summary": "조회해서 받은 값을 계속 쓰고 싶더라도 이 호출이 새 항목을 등록해 주지는 않습니다.",
  "relations": [
    {
      "id": "dictionary",
      "type": "prerequisite"
    },
    {
      "id": "java-objects-equals",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.Map",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html",
      "checked": "2026-12-12",
      "scope": "키 누락 시에만 적용되는 getOrDefault의 대체 값"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "빈 맵에서 getOrDefault(\"첫날\", 1)을 호출한 뒤 같은 키에 대체 값 9를 주면 무엇을 받을까요?",
    "answer": "첫 호출은 값을 저장하지 않았으므로 여전히 키가 없습니다. 새 대체 값인 9가 돌아옵니다."
  }
}
---

전시장별 좌석 수를 null을 허용하는 HashMap에 담았습니다. A관은 좌석이 없는 입석 전용이어서 0, B관은 아직 조사 중이어서 null입니다. C관은 등록 자체가 되지 않았습니다.

세 이름에 getOrDefault를 적용하고 대체 값으로 -1을 줍니다. A관은 0, B관은 null, C관은 -1입니다. 결과를 확인한 뒤에도 맵에 있는 키는 두 개입니다.

B관의 반환값을 int 변수로 바로 받으면 null에서 정수를 꺼낼 수 없어 예외가 납니다. 키가 있을 때도 값이 비어 있을 수 있다면 Integer로 받아 상태를 먼저 확인하거나 자료를 넣을 때부터 null을 허용하지 않는 규칙을 정합니다.
