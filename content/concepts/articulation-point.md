---
{
  "id": "articulation-point",
  "name": "그래프의 단절점",
  "aliases": [
    "Articulation point",
    "Cut vertex"
  ],
  "tags": [
    "알고리즘",
    "그래프 연결성"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "단절점은 무방향 그래프에서 정점 하나와 그 정점에 연결된 모든 간선을 지울 때 연결 요소 수가 증가하는 정점입니다.",
  "summary": "모든 간선에 우회로가 있어도 여러 구역이 한 지점만 공유한다면 단절점이 존재할 수 있습니다.",
  "relations": [
    {
      "id": "graph-bridge",
      "type": "prerequisite"
    },
    {
      "id": "depth-first-search",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Finding articulation points in a graph in O(N+M) - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/graph/cutpoints.html",
      "checked": "2026-12-12",
      "scope": "정점 제거에 따른 연결 요소 증가와 깊이 우선 탐색 루트의 별도 판정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "A, B, C가 한 삼각형을 이룹니다. A의 이웃은 둘인데 A도 단절점인가요?",
    "answer": "A를 제거해도 B와 C가 직접 연결돼 한 덩어리로 남습니다. 이웃이 둘이라는 사실만으로는 단절점이 아닙니다."
  }
}
---

A, B, C가 이루는 삼각형과 C, D, E가 이루는 삼각형이 있습니다. 각 삼각형의 어느 한 변을 닫아도 나머지 두 변을 거쳐 이동할 수 있습니다. 따라서 단절선은 없습니다.

공통 정점 C를 제거하면 A와 B만 이어진 구역, D와 E만 이어진 구역이 남습니다. 원래 하나였던 연결 요소가 둘로 나뉘므로 C는 단절점입니다. 한 변의 통행 중단과 한 지점 전체의 폐쇄는 이렇게 다른 결과를 낼 수 있습니다.

깊이 우선 탐색을 시작한 루트는 탐색 트리에서 독립된 자식이 둘 이상일 때 단절점입니다. 여기서 세는 수는 원래 그래프의 이웃 수와 다릅니다. 다른 이웃을 이미 한 자식 아래에서 방문했을 수도 있습니다.
