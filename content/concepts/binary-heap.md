---
{
  "id": "binary-heap",
  "name": "이진 힙과 최소 힙",
  "aliases": [
    "Binary Heap",
    "Min Heap",
    "최소힙",
    "이진힙"
  ],
  "tags": [
    "완전 이진 트리",
    "우선순위 큐",
    "heapq"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "이진 힙은 위층부터 각 층의 왼쪽에서 오른쪽으로 빈자리 없이 채운 이진 트리에서 부모와 자식의 값에 일정한 대소 관계를 유지하는 자료구조입니다.",
  "summary": "최소 힙에서는 부모가 자식보다 크지 않으므로 맨 위에서 최솟값을 바로 확인할 수 있습니다. 각 부모가 자식보다 크지 않다는 규칙만 지키면 배열 전체를 정렬할 필요가 없습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "tree"
    },
    {
      "type": "prerequisite",
      "id": "priority-queue"
    },
    {
      "type": "related",
      "id": "array"
    },
    {
      "type": "compare",
      "id": "binary-search-tree"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Open Data Structures · BinaryHeap",
      "url": "https://opendatastructures.org/ods-java/10_1_BinaryHeap_Implicit_Bi.html",
      "checked": "2026-12-12",
      "scope": "최소 힙의 배열 표현과 삽입·삭제 후 순서 복구"
    },
    {
      "title": "Python · heapq",
      "url": "https://docs.python.org/3/library/heapq.html",
      "checked": "2026-12-12",
      "scope": "최소 힙 배열에서 0부터 시작하는 자식 위치와 동점 처리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "위층부터 왼쪽 순서로 배열 [2, 5, 3, 9]에 담은 최소 힙입니다. 5가 3보다 앞에 있어도 괜찮은 이유는 무엇인가요? 끝에 1을 넣으면 어떤 값과 차례로 자리를 바꾸나요?",
    "answer": "5와 3은 형제라서 서로의 순서에 제약이 없습니다. 1은 부모 5와 바꾼 뒤 그 위의 2와 바꾸어 [1, 2, 3, 9, 5]가 됩니다."
  }
}
---

작은 수를 먼저 꺼내는 우선순위 큐를 최소 힙으로 만들어 봅시다. 위층부터 왼쪽에서 오른쪽으로 읽어 배열 [2, 5, 3, 9]에 담았습니다. 2의 두 자식은 5와 3이고, 5의 왼쪽 자식은 9입니다.

배열의 위치 번호를 0부터 세면 i번 칸의 두 자식이 있을 위치는 2 × i + 1과 2 × i + 2입니다. 1번 칸의 값 5는 3번 칸의 9를 자식으로 두고 4번 칸은 아직 없습니다.

1을 추가해 4번 칸에 넣습니다. 부모 5보다 작아서 자리를 바꾸고 그 위의 2와도 바꾸면 [1, 2, 3, 9, 5]가 됩니다. 형제끼리나 같은 층 전체에 순서를 강제하지는 않습니다.

최솟값 1을 꺼낼 때는 마지막 값 5로 뿌리의 빈자리를 채웁니다. 두 자식 중 작은 2와 바꾸면 [2, 5, 3, 9]입니다. 5는 자식 9보다 작으므로 여기서 멈춥니다.
