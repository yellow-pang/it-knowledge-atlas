---
{
  "id": "graph-neural-network",
  "name": "그래프 신경망과 이웃 정보",
  "aliases": [
    "Graph Neural Network",
    "GNN",
    "그래프신경망"
  ],
  "tags": [
    "메시지 전달",
    "이웃 집계",
    "GraphSAGE"
  ],
  "domains": [
    "ai"
  ],
  "definition": "그래프 신경망은 점과 점 사이의 연결을 이용해 데이터의 특징을 학습하는 신경망입니다. 이웃끼리 정보를 주고받아 각 점을 설명하는 값을 갱신할 수 있습니다.",
  "summary": "배송 지점의 수요를 추정할 때 그 지점의 기록과 인접 지점의 기록을 함께 사용할 수 있습니다. 어떤 지점을 이웃으로 연결하는지, 여러 값을 어떻게 합치는지에 따라 결과가 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "graph"
    },
    {
      "type": "prerequisite",
      "id": "neural-network"
    },
    {
      "type": "related",
      "id": "embedding"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Distill · A Gentle Introduction to Graph Neural Networks",
      "url": "https://distill.pub/2021/gnn-intro/",
      "checked": "2026-12-12",
      "scope": "그래프에서 점과 연결의 특징, 인접한 점 사이의 메시지 전달과 정보 집계"
    },
    {
      "title": "PyTorch Geometric · SAGEConv",
      "url": "https://pytorch-geometric.readthedocs.io/en/latest/generated/torch_geometric.nn.conv.SAGEConv.html",
      "checked": "2026-12-12",
      "scope": "자기 특징과 이웃 특징의 평균에 가중치를 적용해 더하는 GraphSAGE 연산식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "연결된 이웃의 평균과 자기 값을 절반씩 반영해 한 번 갱신합니다. 자기 값이 4이고 이웃이 2와 10인 경우, 이웃이 6과 6인 경우에 새 값은 각각 얼마인가요? 새 값만 보면 두 이웃의 값이 얼마나 다른지 알 수 있나요?",
    "answer": "두 경우 이웃 평균이 6이라 새 값은 모두 (4＋6)÷2로 5입니다. 두 이웃의 차이는 각각 8과 0이지만 평균만 반영한 새 값에서는 구별할 수 없습니다."
  }
}
---

배송 지점을 점으로, 서로 물량을 넘길 수 있는 지점 사이의 관계를 선으로 그립니다. 각 점에 최근 한 시간의 접수량을 적습니다. 다음 시간에 어느 지점이 바빠질지 추정하는 데 쓸 정보입니다.

A 지점의 접수량은 10건이고 연결된 B와 C는 각각 4건과 8건입니다. 먼저 A의 이웃이 보내온 값을 평균 내면 (4＋8)÷2로 6입니다.

계산을 단순하게 하려고 자기 값과 이웃 평균을 절반씩 반영합니다. A의 새 특징값은 10×0.5＋6×0.5로 8입니다. 이 숫자는 다음 층의 입력으로 쓸 수 있습니다. 실제 접수량이 8건으로 변한 것은 아닙니다.

한 층에서 직접 연결된 이웃의 정보만 모으면 B와 연결됐지만 A와는 연결되지 않은 D의 값이 A에 곧바로 들어오지는 않습니다. 다음 층에서는 B를 거쳐 반영될 수 있습니다. 학습할 때는 실제 관측 결과와 비교하며 각 정보를 얼마나 반영할지 조정합니다.
