---
{
  "id": "java-list-copy",
  "name": "변경 시점을 분리하는 리스트 복사",
  "aliases": [
    "List.copyOf",
    "자바 목록 스냅샷"
  ],
  "tags": [
    "Java",
    "리스트 복사"
  ],
  "domains": [
    "programming"
  ],
  "definition": "List.copyOf는 입력 컬렉션을 순회한 시점의 항목을 같은 순서로 담은 수정 불가 리스트를 제공합니다.",
  "summary": "나중에 원래 목록에서 항목을 넣거나 빼도 이미 얻은 목록의 구성은 유지됩니다.",
  "relations": [
    {
      "id": "java-list-of",
      "type": "prerequisite"
    },
    {
      "id": "list-aliasing-copy",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.List",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html",
      "checked": "2026-12-12",
      "scope": "List.copyOf의 원본 변경 분리와 요소 참조 및 재사용 가능성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "원래 목록에서 항목 두 개의 순서만 맞바꾸면 앞서 얻은 copyOf 결과에도 반영될까요?",
    "answer": "복사한 시점의 순서가 유지됩니다. 원래 목록의 자리를 바꾸는 동작은 이미 만든 결과의 순서를 고치지 않습니다."
  }
}
---

공연 신청자 명단을 계속 수정하는 중에 정오 기준 인쇄본을 만들고 싶습니다. 변경 가능한 names에 "서", "윤"이 있을 때 noon = List.copyOf(names)를 실행합니다. 오후에 names에서 서를 지우고 김을 넣습니다.

정오 명단에는 여전히 서와 윤이 이 순서대로 있습니다. noon에서 직접 항목을 지우는 동작도 허용되지 않습니다. 다만 명단에 이름 문자열 대신 내용을 바꿀 수 있는 신청서 객체를 넣었다면 객체를 수정한 결과는 두 명단에 함께 보일 수 있습니다.

입력 자체가 이미 수정할 수 없는 리스트인 경우에는 구현이 그 객체를 재사용할 수도 있습니다. 복사가 목적을 달성했는지 확인할 때에는 객체가 새로 만들어졌는지보다 이후 어떤 변경에서 분리되는지 시험합니다.
