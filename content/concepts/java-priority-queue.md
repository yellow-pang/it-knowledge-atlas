---
{
  "id": "java-priority-queue",
  "name": "PriorityQueue의 머리와 순회",
  "aliases": [
    "Java PriorityQueue",
    "우선순위 큐 순회"
  ],
  "tags": [
    "Java",
    "우선순위 큐"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바 PriorityQueue는 정해진 비교 순서에서 가장 작은 원소를 다음에 꺼낼 항목으로 둡니다.",
  "summary": "하나씩 꺼내는 순서는 보장되지만 반복자로 전체를 읽는 순서까지 정렬돼 있다고 볼 수는 없습니다.",
  "relations": [
    {
      "id": "priority-queue",
      "type": "prerequisite"
    },
    {
      "id": "java-comparator",
      "type": "related"
    },
    {
      "id": "java-queue-head",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.PriorityQueue",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/PriorityQueue.html",
      "checked": "2026-12-12",
      "scope": "최소 원소의 선택과 동점 처리 및 반복자 순서의 제한"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "점수가 큰 항목부터 꺼내고 싶어 정수의 역순을 비교 규칙으로 지정했습니다. 3, 9, 6 중 처음 꺼낼 값은 무엇인가요?",
    "answer": "역순 기준에서 가장 먼저 오는 9가 큐의 머리가 됩니다."
  }
}
---

마감까지 남은 시간이 각각 7분, 2분, 5분인 일을 자연 순서의 정수 우선순위 큐에 넣습니다. peek()는 가장 급한 2분을 보여 줍니다. 새 작업이 들어오지 않는다면 poll()을 세 번 호출해 2, 5, 7을 차례로 얻습니다.

전체 업무표를 만들려고 반복문으로 큐를 순회하면 그 순서가 달라질 수 있습니다. 원본을 보존하며 처리 순서를 확인하려면 같은 비교 규칙으로 큐를 복사한 뒤 복사본에서 하나씩 꺼낼 수 있습니다.

두 작업의 마감 시간이 같을 때 먼저 등록한 일이 먼저 나올 보장은 없습니다. 같은 시간에서 접수 순서를 지켜야 한다면 시간 다음으로 등록 번호를 비교하는 규칙이 필요합니다.
