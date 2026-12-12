---
{
  "id": "graph",
  "name": "그래프와 방향 간선",
  "aliases": [
    "Graph",
    "유향 그래프",
    "무방향 그래프",
    "방향 그래프"
  ],
  "tags": [
    "정점",
    "간선",
    "노드",
    "경로"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "그래프는 대상을 정점으로, 두 대상 사이의 관계를 간선으로 표현하는 자료구조입니다.",
  "summary": "학습 자료 한 편에 선행 개념이 두 개 있을 수 있습니다. 각 개념을 점으로 두고 무엇을 먼저 읽어야 하는지 화살표를 그리면 서로 겹치는 학습 경로를 표현할 수 있습니다.",
  "relations": [
    {
      "type": "compare",
      "id": "tree"
    },
    {
      "type": "related",
      "id": "binary-search"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Princeton Algorithms · Undirected Graphs",
      "url": "https://algs4.cs.princeton.edu/41graph/",
      "checked": "2026-12-12",
      "scope": "Undirected Graphs 기본 용어와 경로"
    },
    {
      "title": "Princeton Algorithms · Directed Graphs",
      "url": "https://algs4.cs.princeton.edu/42digraph/",
      "checked": "2026-12-12",
      "scope": "방향 그래프와 순환, 위상 정렬의 성립 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "화살표는 선행에서 후속으로 향합니다. A → C, B → C 두 간선만 있습니다. 두 간선에 등장하는 서로 다른 정점은 몇 개이며 C를 배우기 전 필요한 것은 무엇인가요? A가 B보다 먼저인가요?",
    "answer": "정점은 A, B, C 세 개입니다. C 앞에는 A와 B 모두 필요합니다. A와 B 사이의 순서는 정해지지 않았습니다."
  }
}
---

학습 주제로 순차 탐색, 정렬, 이진 탐색을 골라 각각 점 하나로 나타냅니다. 이 점이 정점입니다. 순차 탐색을 먼저 배운 뒤 이진 탐색을 배운다는 규칙을 ‘순차 탐색 → 이진 탐색’으로 적습니다.

화살표 하나가 방향이 있는 간선입니다. 이 예에서 화살표는 먼저 배울 쪽에서 나중에 배울 쪽을 향합니다. 정렬도 미리 알아야 한다면 ‘정렬 → 이진 탐색’을 추가합니다.

이진 탐색에는 들어오는 화살표가 두 개 생깁니다. 두 조건을 모두 표현하면서 이진 탐색을 한 정점으로 유지할 수 있습니다. 두 화살표만으로 순차 탐색과 정렬 중 어느 것을 먼저 배워야 하는지는 정해지지 않습니다.

두 개념을 함께 비교해 보자는 뜻이라면 방향 없는 선으로 잇는 선택도 가능합니다. 비교와 필수 선행을 같은 뜻으로 읽으면 원래 없던 학습 순서를 만들게 됩니다.
