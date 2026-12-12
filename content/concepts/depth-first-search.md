---
{
  "id": "depth-first-search",
  "name": "깊이 우선 탐색",
  "aliases": [
    "Depth-First Search",
    "DFS",
    "깊이우선탐색"
  ],
  "tags": [
    "되돌아가기",
    "재귀 호출",
    "방문 표시"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "깊이 우선 탐색은 아직 방문하지 않은 이웃을 따라 계속 진행하고, 더 갈 곳이 없으면 이전 정점으로 돌아와 다른 길을 살피는 방법입니다.",
  "summary": "관련 글 하나를 끝까지 따라가 본 뒤 읽지 않은 링크가 있는 글로 돌아갑니다. 처음 발견한 길이 가장 짧은지는 별도로 살펴야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "graph"
    },
    {
      "type": "prerequisite",
      "id": "stack"
    },
    {
      "type": "compare",
      "id": "breadth-first-search"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Open Data Structures · Graph Traversal",
      "url": "https://opendatastructures.org/ods-java/12_3_Graph_Traversal.html",
      "checked": "2026-12-12",
      "scope": "12.3.2 재귀 호출과 스택, 방문 중·완료 정점의 구분"
    },
    {
      "title": "Princeton Algorithms · Undirected Graphs",
      "url": "https://algs4.cs.princeton.edu/41graph/",
      "checked": "2026-12-12",
      "scope": "DFS의 경로 탐색과 BFS의 최소 간선 경로 비교"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "A에서 B, D로, B에서 C로, C에서 A, D로 가는 링크가 전부입니다. 알파벳순으로 이웃을 선택해 A부터 깊이 우선으로 탐색합니다. C에서 A를 건너뛰는 이유와 처음 D에 이르는 길을 말하세요. 더 짧은 길도 있나요?",
    "answer": "A는 이미 방문했으므로 건너뜁니다. 처음 찾은 길은 A → B → C → D입니다. A → D로 한 번에 갈 수도 있으므로 처음 찾은 길이 최단은 아닙니다."
  }
}
---

글 A에는 B와 D로 가는 링크가 있습니다. B는 C로, C는 A와 D로 연결됩니다. D에는 링크가 없습니다. 각 글의 링크는 알파벳순으로 살핍니다.

A를 방문했다고 표시하고 먼저 B로 들어갑니다. A에 남은 D 링크는 나중에 살필 수 있도록 A에서 하던 일을 기록합니다. B에서도 같은 방식으로 C로 들어갑니다.

C에서 A로 돌아가는 링크가 보이지만 A는 방문한 적이 있어 건너뜁니다. 이제 D로 갑니다. 처음 D를 찾은 길은 A → B → C → D입니다. A에서 D로 한 번에 가는 링크보다 두 번 더 이동했습니다.

D에서 더 갈 곳이 없으므로 방문한 순서와 반대로 C, B, A에 돌아옵니다. 이때 보류한 일을 스택으로 관리할 수 있습니다. A의 남은 링크 D도 이미 방문했으므로 탐색을 마칩니다.
