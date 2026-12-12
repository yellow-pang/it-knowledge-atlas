---
{
  "id": "breadth-first-search",
  "name": "너비 우선 탐색",
  "aliases": [
    "Breadth-First Search",
    "BFS",
    "너비우선탐색",
    "폭 우선 탐색"
  ],
  "tags": [
    "최소 간선 수",
    "방문 표시",
    "큐"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "너비 우선 탐색은 출발 정점에서 간선을 적게 거쳐 도달할 수 있는 정점부터 차례로 살펴보는 방법입니다.",
  "summary": "한 번 이동해서 볼 수 있는 글들을 먼저 확인하고 그다음 두 번 이동해야 하는 글들을 찾습니다. 이동마다 비용이 같다면 가장 적은 이동 횟수로 가는 길을 구할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "graph"
    },
    {
      "type": "prerequisite",
      "id": "queue"
    },
    {
      "type": "related",
      "id": "graph-representation"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Open Data Structures · Graph Traversal",
      "url": "https://opendatastructures.org/ods-java/12_3_Graph_Traversal.html",
      "checked": "2026-12-12",
      "scope": "12.3.1 너비 우선 탐색의 큐 등록과 거리 순서"
    },
    {
      "title": "Princeton Algorithms · Undirected Graphs",
      "url": "https://algs4.cs.princeton.edu/41graph/",
      "checked": "2026-12-12",
      "scope": "Breadth-first search의 최소 간선 경로"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "A에서 B와 C, B와 C에서 각각 D로 가는 방향 간선만 있습니다. A부터 알파벳순으로 이웃을 검사하고 큐에 넣을 때 표시합니다. 꺼내는 순서와 D까지 최소 이동 횟수, D를 한 번만 넣는 이유는 무엇인가요?",
    "answer": "A, B, C, D 순이고 D까지 두 번 이동합니다. B에서 D를 큐에 넣을 때 표시했으므로 C에서 다시 발견해도 넣지 않습니다."
  }
}
---

글 A에서 B와 C로, B에서 D로, C에서 D와 E로 가는 링크가 있습니다. 링크는 적힌 방향만 따라가며 같은 글의 이웃은 알파벳순으로 살펴봅니다.

먼저 A를 발견했다고 표시하고 먼저 들어온 항목부터 꺼내는 큐에 넣습니다. A를 꺼내 이웃 B와 C를 표시하고 넣습니다. 두 글은 A에서 한 번 이동하면 볼 수 있습니다.

B를 꺼내 D를 표시하고 넣으면 큐에는 C, D가 남습니다. C에서 D로도 갈 수 있지만 D는 넣을 때 이미 표시했으므로 다시 넣지 않습니다. E만 새로 넣습니다.

꺼낸 순서는 A, B, C, D, E입니다. D에 도달하는 데 필요한 최소 이동 횟수는 두 번입니다. 링크마다 읽어야 할 분량이 다르다면 이동 횟수가 가장 적은 경로와 읽는 시간이 가장 짧은 경로가 다를 수 있습니다.
