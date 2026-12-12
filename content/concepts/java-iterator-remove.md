---
{
  "id": "java-iterator-remove",
  "name": "순회 중 방금 읽은 항목 삭제",
  "aliases": [
    "Iterator.remove",
    "자바 반복자 삭제"
  ],
  "tags": [
    "Java",
    "리스트 순회"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Iterator.remove는 삭제를 지원하는 반복자에서 가장 최근에 next로 받은 항목을 원본 컬렉션에서 제거합니다.",
  "summary": "같은 값이 반복돼도 방금 검사한 바로 그 자리를 지울 수 있습니다.",
  "relations": [
    {
      "id": "java-list-remove",
      "type": "prerequisite"
    },
    {
      "id": "for-loop-range",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.Iterator",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Iterator.html",
      "checked": "2026-12-12",
      "scope": "next가 반환한 마지막 항목의 선택적 삭제와 호출 순서 제약"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "hasNext()로 다음 항목이 있음을 확인했습니다. 아직 next는 처음 한 번도 호출하지 않았는데 remove를 실행해도 될까요?",
    "answer": "hasNext는 항목을 꺼내지 않습니다. 먼저 next로 읽어야 삭제할 대상을 정할 수 있습니다."
  }
}
---

출석표에 "민", "준", "민"이 차례로 있습니다. 중복 신청을 정리할 때 앞의 민을 남겨야 합니다. 반복자로 항목을 하나씩 읽고 이미 본 이름을 다시 만나는 순간 그 반복자의 remove()를 호출합니다.

세 번째 이름을 읽은 직후라서 뒤쪽 민만 사라져 ["민", "준"]이 남습니다. 이름을 기준으로 목록에 직접 삭제를 요청했다면 첫 민이 지워질 수 있고 반복자가 순회를 계속할 수 있다는 보장도 잃습니다.

next를 호출하기 전에는 지울 대상이 정해지지 않았습니다. 한 번 읽고 두 번 지우는 것도 허용되지 않습니다. 두 경우 모두 삭제를 지원하는 일반적인 리스트 반복자에서 IllegalStateException이 발생합니다.
