---
{
  "id": "merge-join",
  "name": "병합 조인",
  "aliases": [
    "Merge Join",
    "정렬 병합 조인",
    "Sort Merge Join"
  ],
  "tags": [
    "조인 키 순서",
    "동일 키 묶음",
    "정렬 비용"
  ],
  "domains": [
    "database"
  ],
  "definition": "병합 조인은 두 입력을 조인 키 순서에 맞춰 읽으면서 서로 대응하는 키의 행을 짝짓는 방식입니다.",
  "summary": "두 줄이 작은 번호부터 정렬돼 있으면 더 작은 쪽을 먼저 넘길 수 있습니다. 번호가 만나는 지점에서는 같은 번호를 가진 행이 양쪽에 몇 개씩 있는지도 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-join"
    },
    {
      "type": "prerequisite",
      "id": "sorting"
    },
    {
      "type": "compare",
      "id": "hash-join"
    },
    {
      "type": "compare",
      "id": "nested-loop-join"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 51.5 Planner/Optimizer",
      "url": "https://www.postgresql.org/docs/18/planner-optimizer.html",
      "checked": "2026-12-12",
      "scope": "같은 키 순서의 입력을 준비하고 두 입력을 함께 전진시키는 병합 조인과 다른 조인 방식의 차이"
    },
    {
      "title": "PostgreSQL 18 · 14.1 Using EXPLAIN",
      "url": "https://www.postgresql.org/docs/18/using-explain.html",
      "checked": "2026-12-12",
      "scope": "Merge Join 입력 정렬과 인덱스 순서 활용"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "오름차순으로 정렬한 왼쪽 키가 1, 3, 3, 7이고 오른쪽 키가 2, 3, 3, 3, 7입니다. 같은 키의 모든 쌍을 만드는 내부 병합 조인에서 첫 키 1을 건너뛸 수 있는 이유와 최종 행 수를 설명해 보세요.",
    "answer": "오른쪽에서 가장 작은 키가 이미 2라 이후에도 1은 나오지 않습니다. 키 3은 2×3으로 여섯 쌍, 키 7은 한 쌍이라 모두 7행입니다."
  },
  "comparisonTable": {
    "caption": "같은 키를 연결하는 세 가지 접근",
    "columns": [
      "방식",
      "먼저 확인할 조건"
    ],
    "rows": [
      [
        "중첩 루프",
        "바깥 행 수와 안쪽 탐색 비용"
      ],
      [
        "해시",
        "해시 표의 크기와 키 분포"
      ],
      [
        "병합",
        "두 입력의 정렬 상태와 비용"
      ]
    ]
  }
}
---

왼쪽 행사 신청자 번호가 2, 5, 5, 9이고 오른쪽 강좌 등록자 번호가 3, 5, 8, 9입니다. 두 행사에 모두 참여한 사람에 대해 가능한 신청과 등록의 짝을 만듭니다.

처음에 2와 3을 비교합니다. 오른쪽은 3부터 커지므로 2와 만날 짝이 없습니다. 왼쪽에서 다음 번호 5를 읽으면 이번에는 오른쪽 3이 더 작아 오른쪽을 넘깁니다.

두 쪽이 5에서 만났습니다. 왼쪽에는 5가 두 번 나오므로 오른쪽의 5와 두 쌍을 만듭니다. 오른쪽 8에는 짝이 없고 9에서 한 쌍을 더 찾습니다. 결과는 세 행입니다.

정렬이 풀린 입력에서 같은 방식으로 2를 버리면 나중에 나오는 2를 놓칠 수 있습니다. 미리 정렬하는 비용이 얼마나 드는지, 인덱스를 따라 읽어 필요한 순서를 얻을 수 있는지 확인합니다.
