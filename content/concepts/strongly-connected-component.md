---
{
  "id": "strongly-connected-component",
  "name": "강한 연결 요소",
  "aliases": [
    "Strongly connected component",
    "SCC"
  ],
  "tags": [
    "알고리즘",
    "방향 그래프"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "강한 연결 요소는 방향 그래프에서 임의의 두 정점 사이를 양쪽 방향으로 이동할 수 있는 최대 범위의 정점 묶음입니다.",
  "summary": "한쪽에서 다른 쪽으로 도달하는 길과 돌아오는 길이 모두 있어야 같은 묶음에 들어갑니다.",
  "relations": [
    {
      "id": "graph",
      "type": "prerequisite"
    },
    {
      "id": "depth-first-search",
      "type": "related"
    },
    {
      "id": "topological-sort",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Strongly Connected Components and Condensation Graph - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/graph/strongly-connected-components.html",
      "checked": "2026-12-12",
      "scope": "서로 도달 가능한 최대 정점 집합과 축약 그래프의 비순환성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "A에서 B, B에서 C, C에서 A로 가는 길만 있습니다. 두 점 사이에 직통 왕복로가 없어도 한 강한 연결 요소일까요?",
    "answer": "그렇습니다. 돌아올 때 다른 점을 거쳐도 되므로 세 정점 모두 서로 도달할 수 있습니다."
  }
}
---

작업 상태 A와 B 사이에는 양방향 전환이 있습니다. B에서 C로는 넘어갈 수 있고 C와 D 사이에도 양방향 전환이 있습니다. C나 D에서 A나 B로 돌아가는 전환은 없습니다.

A에서 D까지 갈 수 있지만 D에서 A로 돌아오지 못하므로 네 상태는 두 강한 연결 요소 {A, B}와 {C, D}로 나뉩니다. 방향을 무시하고 선만 따라가면 모두 이어져 보이는 것과 다릅니다.

한 묶음을 정점 하나로 줄이면 첫 묶음에서 둘째 묶음으로 가는 방향만 남습니다. 서로 다른 묶음 사이에 순환이 생긴다면 그 순환에 속한 묶음들은 양방향 이동이 가능해 처음부터 한 묶음이어야 합니다. 따라서 축약한 그래프에는 순환이 없습니다.
