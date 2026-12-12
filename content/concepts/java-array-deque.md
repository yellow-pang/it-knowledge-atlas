---
{
  "id": "java-array-deque",
  "name": "ArrayDeque의 양끝 연산",
  "aliases": [
    "Java ArrayDeque",
    "양방향 큐 메서드"
  ],
  "tags": [
    "Java",
    "덱"
  ],
  "domains": [
    "programming"
  ],
  "definition": "ArrayDeque는 자바에서 앞과 뒤 양쪽으로 항목을 넣고 뺄 수 있는 배열 기반의 덱입니다.",
  "summary": "주로 어느 쪽에 넣고 어느 쪽에서 꺼내는지에 따라 처리 순서를 바꿀 수 있습니다.",
  "relations": [
    {
      "id": "java-queue-head",
      "type": "prerequisite"
    },
    {
      "id": "stack",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.ArrayDeque",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/ArrayDeque.html",
      "checked": "2026-12-12",
      "scope": "앞뒤 삽입과 양 끝 조회·제거 메서드 및 빈 상태"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "A, B, C를 모두 addLast로 넣고 모두 pollLast로 꺼내면 어떤 순서이며 어느 자료구조와 같나요?",
    "answer": "C, B, A입니다. 넣은 쪽에서 바로 꺼내므로 마지막 항목부터 나오는 스택과 같습니다."
  }
}
---

도서 반납 작업 두 건 A와 B를 addLast로 넣어 먼저 온 순서를 유지합니다. 바로 확인해야 할 예약 도서 C를 addFirst로 넣으면 앞에서부터 C, A, B입니다. pollFirst()를 호출해 C부터 처리합니다.

이제 맨 나중에 등록했던 일반 작업을 취소하기 위해 pollLast()를 호출하면 B가 빠지고 A만 남습니다. 양 끝을 확인만 하려면 peekFirst와 peekLast를 씁니다. 한 건만 남은 지금은 양쪽에서 같은 A가 보입니다.

비었을 때 pollFirst와 pollLast는 모두 null을 돌려줍니다. ArrayDeque에는 null 항목을 넣을 수 없어 반환된 null을 빈 상태로 해석할 수 있습니다. 긴급 작업을 계속 앞에 넣으면 일반 작업이 오래 기다릴 수 있다는 점도 고려합니다.
