---
{
  "id": "kruskal",
  "name": "크루스칼 최소 신장 트리",
  "aliases": [
    "Kruskal algorithm",
    "크루스칼 알고리즘"
  ],
  "tags": [
    "알고리즘",
    "최소 신장 트리"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "크루스칼 알고리즘은 가중치가 있는 연결된 무방향 그래프에서 비용이 작은 간선부터 살피며 최소 신장 트리를 만듭니다.",
  "summary": "이미 연결된 두 점을 잇는 간선은 사이클을 만들기 때문에 건너뜁니다.",
  "relations": [
    {
      "id": "disjoint-set",
      "type": "prerequisite"
    },
    {
      "id": "sorting",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Minimum Spanning Tree - Kruskal - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/graph/mst_kruskal.html",
      "checked": "2026-12-12",
      "scope": "간선을 가중치순으로 선택하며 사이클을 제외하는 최소 신장 트리 구성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "세 도시 사이의 세 도로 비용이 모두 2라면 최소 신장 트리는 하나로 정해질까요?",
    "answer": "어느 두 도로를 골라도 세 도시가 이어져 합은 4입니다. 최소 비용은 같아도 서로 다른 세 가지 선택이 가능합니다."
  }
}
---

네 전시실을 잇는 통로의 공사 비용이 AB 1, BC 2, AC 3, CD 4, BD 7입니다. 모든 방이 다른 방으로 갈 수 있게 하되 통로 공사비 합을 최소로 합니다.

AB와 BC를 고르면 A에서 B를 거쳐 C로 갈 수 있습니다. 다음 AC는 비용이 3으로 낮아도 두 끝이 이미 이어져 있어 제외합니다. CD를 고르면 D까지 연결돼 총비용은 1과 2와 4를 더한 7입니다.

두 끝의 소속은 서로소 집합으로 비교할 수 있습니다. 정점이 n개인 연결 그래프에서는 n-1개 간선을 선택하면 끝입니다. 처음부터 나뉜 구역 사이에 후보 간선이 없다면 모든 점을 잇는 트리는 만들어지지 않습니다.
