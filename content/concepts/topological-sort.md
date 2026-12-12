---
{
  "id": "topological-sort",
  "name": "위상 정렬",
  "aliases": [
    "Topological Sort",
    "Topological Ordering",
    "위상정렬"
  ],
  "tags": [
    "방향 비순환 그래프",
    "DAG",
    "선행 관계",
    "graphlib"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "위상 정렬은 방향이 있는 그래프의 모든 간선에 대해 출발 정점이 도착 정점보다 앞에 오도록 정점들을 한 줄로 나열하는 일입니다.",
  "summary": "학습 주제에 선행 조건이 있으면 그 조건을 지키는 순서를 만들 수 있습니다. 당장 읽을 수 있는 글이 여러 편이면 정답이 되는 순서도 여러 개일 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "graph"
    },
    {
      "type": "related",
      "id": "queue"
    },
    {
      "type": "related",
      "id": "sorting"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python · graphlib",
      "url": "https://docs.python.org/3/library/graphlib.html",
      "checked": "2026-12-12",
      "scope": "TopologicalSorter에서 선행 노드와 준비된 노드 집합, 순환 예외"
    },
    {
      "title": "Princeton Algorithms · Directed Graphs",
      "url": "https://algs4.cs.princeton.edu/42digraph/",
      "checked": "2026-12-12",
      "scope": "방향 그래프와 순환, 위상 정렬의 성립 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "화살표가 앞에서 뒤로 향하도록 A → C, B → C, C → D의 네 정점을 나열하는 두 방법은 무엇인가요? D → B를 추가하면 왜 전체 순서를 정할 수 없나요?",
    "answer": "A, B, C, D와 B, A, C, D가 모두 가능합니다. D → B를 추가하면 B, C, D가 서로 앞서야 하는 순환이 생겨 세 항목 중 하나를 먼저 배치할 수 없습니다."
  }
}
---

A와 B를 모두 익혀야 C를 읽고, C를 익혀야 D를 읽는다고 합시다. 필요한 선행에서 후속으로 A → C, B → C, C → D를 그립니다.

시작할 때 끝내지 않은 선행이 없는 정점은 A와 B입니다. A를 먼저 고르면 C에는 아직 B라는 조건이 남습니다. B를 끝낸 뒤에야 C, 그다음 D를 고를 수 있습니다.

Python의 graphlib에서는 TopologicalSorter에 각 항목과 선행 항목을 등록할 수 있습니다. 준비된 항목을 함께 꺼내고 처리한 항목을 완료로 표시하면 그 결과로 새로 가능해진 항목을 확인할 수 있습니다.

B, A, C, D 순으로 공부해도 모든 화살표의 방향을 지킵니다. 그런데 D를 마쳐야 B를 읽을 수 있다는 조건을 더하면 B → C → D → B로 되돌아옵니다. A를 먼저 끝내더라도 네 항목을 모두 나열할 수 없습니다.
