---
{
  "id": "btree-index",
  "name": "B 트리 인덱스",
  "aliases": [
    "B-tree Index",
    "BTree",
    "B트리 인덱스",
    "비트리 인덱스"
  ],
  "tags": [
    "범위 검색",
    "잎 페이지",
    "페이지 분할",
    "HypoPG"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "B 트리 인덱스는 정렬된 키의 범위를 여러 갈래로 나누어 원하는 값이나 구간을 찾는 균형 잡힌 트리 구조의 색인입니다.",
  "summary": "십만 권에서 번호가 연속된 몇 권만 찾는다면 시작 번호가 있을 곳으로 내려가 조건을 벗어날 때까지만 읽을 수 있습니다. 열 권이 한곳에 모인 작은 표라면 바로 표를 훑는 쪽이 나을 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "tree"
    },
    {
      "type": "prerequisite",
      "id": "database-index"
    },
    {
      "type": "related",
      "id": "query-plan"
    },
    {
      "type": "related",
      "id": "binary-search"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST 알고리즘·자료구조 사전 · B-tree",
      "url": "https://xlinux.nist.gov/dads/HTML/btree.html",
      "checked": "2026-12-12",
      "scope": "여러 자식을 허용하는 균형 탐색 트리와 높이"
    },
    {
      "title": "PostgreSQL 18 · 11.2.1 B-Tree",
      "url": "https://www.postgresql.org/docs/18/indexes-types.html",
      "checked": "2026-12-12",
      "scope": "정렬 가능한 값의 동등·범위 비교 지원"
    },
    {
      "title": "PostgreSQL 18 · 65.1.4.1 B-Tree Structure",
      "url": "https://www.postgresql.org/docs/18/btree.html",
      "checked": "2026-12-12",
      "scope": "내부·잎 페이지가 가리키는 대상, 같은 층의 연결과 페이지 분할"
    },
    {
      "title": "PostgreSQL 18 · 14.1 Using EXPLAIN",
      "url": "https://www.postgresql.org/docs/18/using-explain.html",
      "checked": "2026-12-12",
      "scope": "작은 표의 순차 스캔과 실제 실행 여부"
    },
    {
      "title": "HypoPG/hypopg · README",
      "url": "https://github.com/HypoPG/hypopg",
      "checked": "2026-12-12",
      "scope": "가상 인덱스를 추가한 연결에서 EXPLAIN과 EXPLAIN ANALYZE의 차이"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "도서 번호 1~100이 빠짐없이 있고 B 트리 인덱스의 잎 페이지가 1~40, 41~80, 81~100으로 나뉩니다. 39 이상 42 이하를 찾으려면 어디서 시작해 어디서 멈출까요? HypoPG의 가상 인덱스로 이 조회가 빨라졌다고 결론 낼 수 있을까요?",
    "answer": "첫 잎의 39에서 시작해 40을 읽고 다음 잎에서 41, 42까지 읽습니다. 43부터는 범위를 벗어납니다. 가상 인덱스로는 예상 계획을 확인할 수 있고 실제 속도는 실물이 있는 환경에서 측정해야 합니다."
  }
}
---

데이터베이스가 자료를 묶어 읽고 쓰는 단위를 페이지라고 합니다. PostgreSQL의 B 트리 인덱스에서 위쪽의 내부 페이지는 키의 범위에 따라 다음에 읽을 페이지를 안내합니다. 맨 아래의 잎 페이지에는 표의 행을 가리키는 항목이 있습니다.

내부 페이지 하나가 여러 갈래를 안내하고 모든 잎은 같은 깊이에 놓입니다. 한 단계에서 많은 갈래로 나뉠 수 있어 항목이 많아도 적은 단계를 거쳐 잎에 닿을 수 있습니다.

도서 번호가 1부터 100까지 하나씩 있고 세 잎 페이지에 1~40, 41~80, 81~100이 담겼다고 가정합니다. 39 이상 42 이하를 찾으면 첫 잎에서 39, 40을 읽습니다. 잎끼리 이어져 있으므로 다음 잎에서 41, 42를 읽습니다. 43부터는 범위를 벗어나 세 번째 잎까지 갈 필요가 없습니다.

새 항목을 넣을 자리가 부족하면 페이지를 둘로 나누고 부모에도 새 페이지로 가는 길을 추가할 수 있습니다. 자주 바뀌는 표라면 이런 관리 비용도 고려합니다.

표가 작으면 인덱스를 거치는 것보다 표를 훑는 편이 나을 수 있습니다. PostgreSQL 확장 기능 HypoPG는 인덱스가 있다고 가정했을 때의 조회 계획을 EXPLAIN으로 보여 줍니다. 실제로 쿼리를 실행하는 EXPLAIN ANALYZE에는 이 가상 인덱스가 쓰이지 않습니다.
