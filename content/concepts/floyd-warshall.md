---
{
  "id": "floyd-warshall",
  "name": "플로이드·워셜 알고리즘",
  "aliases": [
    "Floyd Warshall",
    "모든 쌍 최단 경로"
  ],
  "tags": [
    "알고리즘",
    "최단 경로"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "플로이드·워셜 알고리즘은 중간에 거쳐도 되는 정점을 하나씩 추가하면서 모든 출발지와 도착지 쌍의 최단 거리를 구합니다.",
  "summary": "거리표의 각 칸에서 기존 경로와 새로 허용한 정점을 거치는 경로를 비교합니다.",
  "relations": [
    {
      "id": "graph-representation",
      "type": "prerequisite"
    },
    {
      "id": "bellman-ford",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Floyd-Warshall - finding all shortest paths - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/graph/all-pair-shortest-path-floyd-warshall.html",
      "checked": "2026-12-12",
      "scope": "허용하는 중간 정점을 늘리며 거리 행렬을 갱신하는 원리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "D에서 E는 6이고 E에서 F로 갈 길이 아직 없습니다. E를 거쳐 D에서 F로 가는 비용을 6으로 적어도 될까요?",
    "answer": "갈 수 없는 구간을 0으로 계산할 수 없습니다. D에서 F로 가는 기존 거리나 미연결 표시를 유지합니다."
  }
}
---

세 강의동 사이 이동 시간을 표로 만듭니다. A에서 C로 직접 가면 12분, A에서 B까지 4분, B에서 C까지 3분입니다. B를 중간 지점으로 허용하면 A에서 C까지의 칸은 기존 12와 4+3 중 작은 7로 바뀝니다.

처음에는 같은 지점끼리 거리를 0으로 두고 직접 길이 없는 쌍은 아직 갈 수 없다고 표시합니다. 중간 정점까지의 두 구간이 모두 연결돼 있어야 그 경로의 비용을 더할 수 있습니다.

표준 구현은 허용할 중간 정점을 가장 바깥 반복문에서 고릅니다. 정점 n개에 대해 시간은 O(n³), 표의 공간은 O(n²)입니다. 경유할 수 있는 음수 사이클이 있으면 영향을 받는 쌍의 최단 거리가 유한하게 정해지지 않습니다.
