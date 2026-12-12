---
{
  "id": "graph-representation",
  "name": "인접 리스트와 인접 행렬",
  "aliases": [
    "Adjacency List",
    "Adjacency Matrix",
    "인접리스트",
    "인접행렬"
  ],
  "tags": [
    "그래프 표현",
    "간선 검색",
    "공간 복잡도"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "인접 리스트는 각 정점에서 바로 갈 수 있는 정점들을 목록으로 담고, 인접 행렬은 정점 쌍마다 직접 연결 여부를 한 칸에 담는 표현입니다.",
  "summary": "개념이 네 개이고 연결이 세 개라면 목록에는 목적지 세 개를 적습니다. 정점 쌍을 표로 만들면 빈 관계까지 포함해 16칸으로 연결 여부를 나타낼 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "graph"
    },
    {
      "type": "related",
      "id": "array"
    },
    {
      "type": "related",
      "id": "space-complexity"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Open Data Structures · AdjacencyMatrix",
      "url": "https://opendatastructures.org/ods-java/12_1_AdjacencyMatrix_Repres.html",
      "checked": "2026-12-12",
      "scope": "인접 행렬의 칸 수와 간선 확인 및 이웃 순회"
    },
    {
      "title": "Open Data Structures · AdjacencyLists",
      "url": "https://opendatastructures.org/ods-java/12_2_AdjacencyLists_Graph_a.html",
      "checked": "2026-12-12",
      "scope": "간선의 목록 표현과 이웃 순회, 공간 비용"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "정점 A, B, C, D 사이에 A → B, A → D, C → D만 있습니다. 행은 출발지, 열은 목적지이며 간선이 있으면 1, 없으면 0을 씁니다. 인접 리스트에 적는 목적지는 모두 몇 개이고, 인접 행렬의 칸은 몇 개인가요? D행 A열에는 무엇을 쓰나요?",
    "answer": "목록에는 B, D, D로 총 세 항목을 담고 행렬은 4 × 4 = 16칸입니다. D에서 A로 직접 가는 간선이 없으므로 D행 A열은 0입니다."
  },
  "comparisonTable": {
    "caption": "방향 그래프의 두 표현",
    "columns": [
      "확인할 것",
      "인접 리스트",
      "인접 행렬"
    ],
    "rows": [
      [
        "A의 이웃 열거",
        "B, D 읽기",
        "A행 네 칸 검사"
      ],
      [
        "A → C 존재 여부",
        "A의 목록 끝까지 확인",
        "A행 C열 확인"
      ],
      [
        "저장 구조",
        "목록 4개와 항목 3개",
        "4행 4열"
      ]
    ]
  }
}
---

방향이 있는 그래프에 정점 A, B, C, D가 있습니다. 화살표는 A → B, A → D, C → D 세 개입니다. 같은 출발지와 목적지 사이에는 화살표를 하나만 허용합니다.

인접 리스트는 A의 목록에 B와 D를, C의 목록에 D를 적습니다. B와 D의 목록은 비어 있습니다. 출발지 네 곳의 목록과 그 안에 담긴 목적지 세 개를 관리하면 됩니다.

인접 행렬에서는 행을 출발지, 열을 목적지로 정합니다. A, B, C, D 순서로 열을 놓고 연결이 있으면 1, 없으면 0을 씁니다. A행은 [0, 1, 0, 1]입니다. D행의 A열은 역방향 화살표가 없어 0입니다.

행렬에서는 A에서 D로 가는 간선이 있는지 한 칸을 보면 됩니다. A의 모든 이웃을 나열할 때는 네 칸을 읽어야 합니다. 단순한 목록에서는 이웃 두 개만 읽으면 되지만 특정 이웃이 없는지 보려면 끝까지 확인할 수 있습니다.
