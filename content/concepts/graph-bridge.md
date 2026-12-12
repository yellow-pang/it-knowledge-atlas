---
{
  "id": "graph-bridge",
  "name": "그래프의 단절선",
  "aliases": [
    "Bridge edge",
    "그래프 브리지"
  ],
  "tags": [
    "알고리즘",
    "그래프 연결성"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "단절선은 무방향 그래프에서 그 간선 하나를 제거했을 때 연결 요소 수가 늘어나는 간선입니다.",
  "summary": "간선의 두 끝 사이에 그 간선을 지나지 않는 다른 경로가 있는지로 판단할 수 있습니다.",
  "relations": [
    {
      "id": "graph",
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
      "title": "Finding bridges in a graph in O(N+M) - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/graph/bridge-searching.html",
      "checked": "2026-12-12",
      "scope": "간선 삭제에 따른 연결 요소 수의 변화와 깊이 우선 탐색의 우회 경로 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 섬 사이에 독립된 다리 두 개만 있습니다. 어느 한 다리가 단절선일까요?",
    "answer": "한 다리만 지워도 다른 다리로 두 섬을 오갈 수 있습니다. 둘 중 어느 것도 단독으로는 단절선이 아닙니다."
  }
}
---

세 건물 A, B, C가 삼각형 모양의 보행로로 연결돼 있고 별관 D로 가는 길은 C에서 시작하는 한 개뿐입니다. A와 B 사이 공사로 직통 길이 닫혀도 C를 지나갈 수 있어 네 건물이 계속 연결됩니다.

반면 C와 D 사이를 닫으면 D는 나머지 건물과 떨어집니다. 한 덩어리이던 그래프가 두 덩어리로 바뀌므로 CD가 단절선입니다. 간선이 순환 경로에 포함되면 그 경로의 나머지 부분이 우회로를 제공합니다.

깊이 우선 탐색으로 조사할 때에는 자식 쪽에서 부모 간선을 다시 쓰지 않고 부모나 더 위의 조상으로 돌아갈 방법이 있는지 확인합니다. 다른 길이 없다면 그 자식으로 내려간 간선이 단절선입니다.
