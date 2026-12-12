---
{
  "id": "prim",
  "name": "프림 최소 신장 트리",
  "aliases": [
    "Prim algorithm",
    "프림 알고리즘"
  ],
  "tags": [
    "알고리즘",
    "최소 신장 트리"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "프림 알고리즘은 한 정점에서 출발해 현재 트리에 속한 정점과 바깥 정점을 잇는 가장 싼 간선을 하나씩 더합니다.",
  "summary": "새 지점을 연결할 때 전체 경로 길이와 바로 추가할 간선의 비용을 구별해야 합니다.",
  "relations": [
    {
      "id": "kruskal",
      "type": "compare"
    },
    {
      "id": "graph",
      "type": "prerequisite"
    },
    {
      "id": "priority-queue",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Minimum Spanning Tree - Prim's Algorithm - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/graph/mst_prim.html",
      "checked": "2026-12-12",
      "scope": "현재 트리의 안과 밖을 잇는 최소 간선을 골라 확장하는 규칙"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "현재 트리에 A, B가 있습니다. AB의 비용이 1이고 AC가 8, BD가 6, CD가 2라면 다음 간선은 무엇인가요?",
    "answer": "안과 밖을 가로지르는 후보는 AC와 BD뿐입니다. 둘 중 비용이 작은 BD를 선택합니다."
  }
}
---

학교 A에서 출발해 교실 B와 C를 연결합니다. 공사 비용은 AB가 4, AC가 5, BC가 2입니다. 처음에는 A와 이어지는 4와 5 중 4를 골라 B를 추가합니다. BC는 값이 가장 작아도 이때는 두 끝이 모두 바깥에 있습니다.

이제 C로 가는 후보는 AC와 BC입니다. B에서 C에 연결하는 비용 2가 더 낮아서 BC를 선택합니다. 총공사비는 6입니다. A에서 C까지의 경로도 6이지만 두 지점을 직접 이으면 5였을 것입니다.

모든 지점을 잇는 비용을 작게 하는 목표와 출발점에서 각 지점까지 거리를 작게 하는 목표는 서로 다릅니다. 출발점부터의 누적 거리를 기준으로 고르면 프림 알고리즘의 선택과 달라질 수 있습니다.
