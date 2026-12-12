---
{
  "id": "page-replacement",
  "name": "페이지 교체와 FIFO·LRU",
  "aliases": [
    "Page Replacement",
    "페이지 교체 알고리즘",
    "LRU",
    "Least Recently Used"
  ],
  "tags": [
    "페이지 폴트",
    "선입선출",
    "참조열"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "페이지 교체는 메모리에 새 페이지를 들여와야 하는데 빈 자리가 없을 때 어느 페이지의 자리를 내줄지 결정하는 일입니다.",
  "summary": "먼저 들어온 페이지를 빼는 FIFO와 마지막으로 사용한 지 가장 오래된 페이지를 빼는 LRU는 자주 다시 읽는 페이지를 다르게 취급합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "page-fault"
    },
    {
      "type": "related",
      "id": "queue"
    },
    {
      "type": "related",
      "id": "locality"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "UIC Operating Systems · Virtual Memory",
      "url": "https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/9_VirtualMemory.html",
      "checked": "2026-12-12",
      "scope": "페이지 교체 알고리즘의 FIFO·LRU와 참조열"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "빈 메모리에 두 페이지만 들어갑니다. A, B, A, C, A 순으로 읽으며 없는 페이지는 폴트 한 번으로 들여옵니다. C를 위해 FIFO와 LRU가 각각 내보내는 페이지는 무엇이며, 전체 폴트는 몇 번인가요?",
    "answer": "FIFO는 먼저 들어온 A를 내보내 네 번, LRU는 마지막으로 사용한 지 더 오래된 B를 내보내 세 번입니다. 세 번째에 A를 읽으면 최근 사용 순서만 달라집니다."
  }
}
---

메모리에 페이지를 두 개까지 둘 수 있고 처음에는 비어 있습니다. 페이지 A, B, A, C, A를 차례대로 읽습니다. 없는 페이지를 읽을 때마다 한 번의 페이지 폴트가 생긴다고 가정합니다.

처음 A와 B를 들여올 때 각각 한 번씩 폴트가 납니다. 세 번째에 A를 다시 읽을 때는 이미 메모리에 있습니다. A는 B보다 먼저 들어왔지만 B보다 최근에 읽혔습니다.

C를 넣을 때 FIFO는 가장 먼저 들어온 A를 내보냅니다. 마지막에 A를 다시 들여와야 하므로 처음 두 번과 C, 마지막 A를 합쳐 총 네 번의 폴트가 생깁니다.

LRU는 마지막으로 읽은 시점이 더 오래된 B를 내보냅니다. A가 남아 있어 마지막 읽기는 적중하고 폴트는 총 세 번입니다. 마지막 요청이 B였다면 오히려 B를 남긴 FIFO가 유리합니다.
