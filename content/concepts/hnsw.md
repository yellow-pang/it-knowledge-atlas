---
{
  "id": "hnsw",
  "name": "계층형 근접 그래프 검색",
  "aliases": [
    "HNSW",
    "Hierarchical Navigable Small World",
    "근사 최근접 이웃 검색"
  ],
  "tags": [
    "벡터 인덱스",
    "pgvector",
    "ef_search",
    "ANN"
  ],
  "domains": [
    "ai"
  ],
  "definition": "HNSW는 가까운 벡터를 여러 층의 그래프로 연결해 두고 위층부터 이웃을 따라가며 질의와 가까운 후보를 빠르게 찾는 근사 검색 방법입니다.",
  "summary": "모든 문서와 거리를 재지 않고 일부 문서를 따라가며 유망한 구역을 먼저 찾습니다. 탐색을 빨리 끝내려다 더 가까운 글을 놓칠 수 있어 전체 대조 결과와 비교해 봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "semantic-search"
    },
    {
      "type": "prerequisite",
      "id": "graph"
    },
    {
      "type": "related",
      "id": "search-evaluation"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Malkov·Yashunin · Efficient and robust approximate nearest neighbor search using Hierarchical Navigable Small World graphs",
      "url": "https://arxiv.org/abs/1603.09320",
      "checked": "2026-12-12",
      "scope": "초록에서 일부 원소로 상위 층을 구성하고 위에서부터 탐색하는 근사 방법"
    },
    {
      "title": "pgvector/pgvector · README",
      "url": "https://github.com/pgvector/pgvector",
      "checked": "2026-12-12",
      "scope": "HNSW의 다층 그래프와 Query Options에서 hnsw.ef_search에 따른 탐색 범위 조절"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 거리 기준으로 모든 벡터를 대조한 상위 세 편은 A, B, C입니다. HNSW의 세 결과가 B, A, D라면 기준 목록 중 얼마를 찾았나요? pgvector에서 탐색 후보 폭을 늘릴 때 무엇을 함께 재야 하나요?",
    "answer": "기준 목록 중 A와 B를 찾아 2/3입니다. 탐색 후보를 늘리면 누락이 줄어들 여지가 있지만 계산이 늘어날 수 있으므로 같은 질의에서 기준 목록과 겹치는 비율과 지연 시간을 함께 잽니다."
  }
}
---

백만 편의 문서 임베딩 중 질문 벡터와 가장 가까운 세 개를 찾으려 합니다. 각 벡터와 거리를 모두 계산하면 정확히 비교할 수 있지만 질의마다 백만 번의 비교가 필요합니다.

HNSW 인덱스는 벡터를 점으로 놓고 가까운 점들을 연결합니다. 아래층에는 모든 점이 들어가고 위로 갈수록 일부 점만 남습니다. 위층에서는 적은 수의 점을 따라 넓은 범위를 옮겨 다닐 수 있습니다.

위층에서 질문에 가까운 점을 찾고 그 점에서 아래층 탐색을 시작합니다. 아래에서는 더 많은 이웃을 살펴봅니다. 중간에 후보를 적게 남기면 가장 가까운 점으로 이어지는 갈래를 놓칠 수 있습니다.

PostgreSQL의 pgvector에서는 검색할 때 hnsw.ef_search로 탐색 중 유지할 후보 폭을 조절할 수 있습니다. 한 번에 보여 줄 결과가 세 편이어도 그보다 많은 후보를 비교할 수 있습니다.

값을 바꿀 때는 같은 질문을 전체 대조와 근사 검색에 넣어 보세요. 두 목록이 거의 같아도 실제 학습에 쓸모 있는지는 별도 문제입니다. 거리 자체가 질문 의도를 잘 반영하는지도 확인해야 합니다.
