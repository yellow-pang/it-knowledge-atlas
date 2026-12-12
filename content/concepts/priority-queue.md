---
{
  "id": "priority-queue",
  "name": "우선순위 큐",
  "aliases": [
    "Priority Queue",
    "우선순위큐",
    "우선 순위 큐"
  ],
  "tags": [
    "동점 처리",
    "접수 순서",
    "최솟값"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "우선순위 큐는 항목을 넣어 두고 꺼낼 때마다 정해진 기준에서 우선순위가 가장 높은 항목을 선택하는 자료구조입니다.",
  "summary": "복습 예정일이 다른 카드 중 가장 오래 밀린 카드를 먼저 고를 수 있습니다. 예정일이 같다면 어떤 카드를 먼저 보여 줄지도 규칙에 포함해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "queue"
    },
    {
      "type": "related",
      "id": "cpu-scheduling"
    },
    {
      "type": "related",
      "id": "sorting"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python · heapq",
      "url": "https://docs.python.org/3/library/heapq.html",
      "checked": "2026-12-12",
      "scope": "Priority Queue Implementation Notes의 우선순위와 등록 순번을 조합하는 방법"
    },
    {
      "title": "Open Data Structures · BinaryHeap",
      "url": "https://opendatastructures.org/ods-java/10_1_BinaryHeap_Implicit_Bi.html",
      "checked": "2026-12-12",
      "scope": "최솟값을 먼저 꺼내는 우선순위 큐의 구현"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "작은 수가 우선인 큐에 A(3), B(1), C(1)을 넣었습니다. 동점은 접수순입니다. 한 개를 꺼내고 D(0)을 넣은 뒤 전부 꺼내면 순서는 어떻게 되나요? 접수순을 지키려면 무엇을 기록해야 하나요?",
    "answer": "먼저 B가 나오고 D, C, A가 이어집니다. 같은 우선순위 안에서 앞선 항목을 고르려면 등록할 때 증가하는 순번을 함께 기록하면 됩니다."
  }
}
---

같은 달의 복습 카드 A, B, C를 이 순서로 넣었습니다. 각각 예정일은 9일, 6일, 6일입니다. 앞선 날짜가 우선이고 같으면 먼저 들어온 카드부터 꺼냅니다.

카드마다 예정일과 등록 순번을 나란히 기록하면 A는 (9, 1), B는 (6, 2), C는 (6, 3)입니다. 첫 숫자가 작을수록 우선이고 첫 숫자가 같을 때만 뒤 숫자를 비교합니다.

처음에는 B를 꺼냅니다. 이때 예정일이 5일인 D를 추가하면 다음은 D입니다. 이어서 C와 A를 꺼냅니다. 이미 꺼낸 B의 순서는 달라지지 않습니다.

날짜만 비교하도록 만든 우선순위 큐라면 B와 C가 어느 순서로 나올지 이 기준만으로는 정할 수 없습니다. Python의 heapq 문서에서도 같은 순위일 때 등록 순번을 이용하는 방법을 설명합니다.
