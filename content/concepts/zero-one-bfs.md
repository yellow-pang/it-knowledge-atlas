---
{
  "id": "zero-one-bfs",
  "name": "0-1 너비 우선 탐색",
  "aliases": [
    "0-1 BFS",
    "이진 가중치 최단 경로"
  ],
  "tags": [
    "알고리즘",
    "최단 경로"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "0-1 너비 우선 탐색은 모든 간선의 비용이 0이나 1일 때 덱의 양끝을 사용해 최단 비용을 찾는 알고리즘입니다.",
  "summary": "비용을 더 쓰지 않고 도달할 수 있는 곳을 먼저 처리해 가까운 거리부터 탐색합니다.",
  "relations": [
    {
      "id": "breadth-first-search",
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
      "title": "0-1 BFS - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/graph/01_bfs.html",
      "checked": "2026-12-12",
      "scope": "가중치가 0 또는 1인 간선의 거리 완화와 덱의 앞뒤 삽입 규칙"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "현재까지 비용이 4인 곳에서 무료 통로와 비용 1인 통로로 각각 새 지점의 거리를 개선했습니다. 둘은 어디에 넣을까요?",
    "answer": "거리 4인 지점은 덱의 앞, 거리 5인 지점은 뒤입니다. 현재 비용을 유지하는 쪽이 먼저 처리됩니다."
  }
}
---

전시장에서 A에서 C로 곧장 가려면 표 한 장이 필요하고 A에서 B, B에서 C로 가는 통로는 무료입니다. 단순히 이동 횟수가 적은 길만 고르면 한 번에 가는 유료 통로를 선택합니다.

A를 처리하며 비용 1인 C는 덱 뒤에 넣고 비용 0인 B는 앞에 넣습니다. B를 먼저 꺼내 C까지 이어 보면 누적 비용은 0입니다. 앞서 기록한 1보다 작으므로 C의 비용을 고치고 앞에 넣습니다.

처음 발견한 C를 방문 완료로 고정했으면 개선을 놓쳤을 것입니다. 또 비용이 2나 3인 통로도 있다면 앞뒤 두 곳만 골라 넣는 방식으로 거리순 처리를 보장할 수 없습니다. 허용되는 가중치의 범위를 확인합니다.
