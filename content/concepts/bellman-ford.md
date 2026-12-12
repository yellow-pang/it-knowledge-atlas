---
{
  "id": "bellman-ford",
  "name": "벨만·포드 알고리즘",
  "aliases": [
    "Bellman Ford",
    "벨만 포드 최단 경로"
  ],
  "tags": [
    "알고리즘",
    "최단 경로"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "벨만·포드 알고리즘은 모든 간선을 반복해서 확인하며 한 출발점에서 각 정점까지의 최단 거리를 갱신합니다.",
  "summary": "음수 가중치도 다룰 수 있지만 비용을 무한히 낮추는 경로가 있다면 유한한 최솟값을 정할 수 없습니다.",
  "relations": [
    {
      "id": "graph",
      "type": "prerequisite"
    },
    {
      "id": "dijkstra",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Bellman-Ford - finding shortest paths with negative weights - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/graph/bellman_ford.html",
      "checked": "2026-12-12",
      "scope": "간선 완화의 반복 횟수와 출발점에서 도달 가능한 음수 사이클의 검출"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "출발점에서 갈 수 없는 별도 구역에 음수 사이클이 있습니다. 출발점 하나로 실행한 검사에서 이 사이클도 발견할까요?",
    "answer": "도달하지 못한 구역의 간선은 완화하지 않으므로 그 사이클은 검출되지 않습니다."
  }
}
---

공정 이동의 순비용이 A에서 B로 5, A에서 C로 2, B에서 C로 -4입니다. 재활용으로 얻은 절감액을 음수로 기록했다고 합시다. 처음에 A에서 C로 가는 2를 알았더라도 B를 거치면 5에 -4를 더한 1로 줄어듭니다.

각 간선의 출발점까지 알려진 비용에 간선 비용을 더해 더 작으면 바꿉니다. 이런 갱신을 완화라고 합니다. 아직 출발점에서 도달하지 못한 곳의 간선은 건너뜁니다.

정점이 n개이고 도달 가능한 음수 사이클이 없다면 최대 n-1차례 전체 간선을 확인해 충분합니다. 다음 차례에도 줄어드는 값이 있다면 출발점에서 도달 가능한 음수 사이클이 있는지 알 수 있습니다.
