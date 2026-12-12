---
{
  "id": "java-sub-list",
  "name": "원본에 연결된 부분 리스트",
  "aliases": [
    "List.subList",
    "자바 구간 뷰"
  ],
  "tags": [
    "Java",
    "리스트 구간"
  ],
  "domains": [
    "programming"
  ],
  "definition": "subList는 시작 위치를 포함하고 끝 위치를 제외한 구간을 원래 리스트와 연결해 보여 줍니다.",
  "summary": "일부 항목에만 목록 연산을 적용할 때 원본의 어느 구간이 바뀌는지 예상할 수 있습니다.",
  "relations": [
    {
      "id": "java-list-copy",
      "type": "prerequisite"
    },
    {
      "id": "java-list-remove",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.List",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html",
      "checked": "2026-12-12",
      "scope": "subList의 양방향 변경 반영과 원본 구조 변경에 따른 사용 제약"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "원본이 [3, 4, 5, 6]이고 part가 subList(2, 4)입니다. part.set(0, 9) 이후 원본은 무엇일까요?",
    "answer": "부분 목록의 0번은 원본의 2번이므로 [3, 4, 9, 6]이 됩니다."
  }
}
---

주간 일정이 [월, 화, 수, 목, 금]인 변경 가능한 ArrayList입니다. mid = days.subList(1, 4)는 화, 수, 목을 보여 줍니다. mid.get(0)은 원본의 첫 항목인 월이 아니라 구간이 시작하는 화입니다.

mid.clear()를 실행하면 부분 목록의 세 자리가 없어지면서 원본에도 월과 금만 남습니다. 반면 List.copyOf(mid)로 구간의 내용을 미리 보관했다면 그 기록에는 세 요일이 남습니다.

부분 목록을 쓰는 도중 원본에서 직접 항목을 추가하거나 삭제해 구조를 바꾸면 기존 부분 목록의 동작은 보장되지 않습니다. 양쪽에서 편집할 일이 있다면 원본의 구조를 고친 다음 필요한 구간을 다시 얻습니다.
