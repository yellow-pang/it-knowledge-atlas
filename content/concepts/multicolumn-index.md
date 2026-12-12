---
{
  "id": "multicolumn-index",
  "name": "복합 B 트리 인덱스",
  "aliases": [
    "다중 열 인덱스",
    "Multicolumn Index",
    "Composite Index"
  ],
  "tags": [
    "선두 열",
    "범위 조건",
    "열 순서"
  ],
  "domains": [
    "database"
  ],
  "definition": "복합 B 트리 인덱스는 두 개 이상의 열을 정해진 순서로 비교해 행의 위치를 찾을 수 있도록 정리한 구조입니다.",
  "summary": "지점별로 먼저 묶고 그 안에서 날짜를 정렬한 인덱스를 생각해 보세요. 특정 지점의 하루치와 전 지점의 하루치는 인덱스에서 살필 구간의 모양이 다릅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-index"
    },
    {
      "type": "related",
      "id": "btree-index"
    },
    {
      "type": "related",
      "id": "sql-order-limit"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 11.3 Multicolumn Indexes",
      "url": "https://www.postgresql.org/docs/18/indexes-multicolumn.html",
      "checked": "2026-12-12",
      "scope": "B 트리의 선두 열 동등 조건, 다음 열의 범위 조건과 PostgreSQL 18의 건너뛰기 탐색"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "인덱스가 (반 번호, 출석일) 순이고 반마다 열흘치 기록이 있습니다. 2반의 마지막 이틀과 모든 반의 마지막 이틀 중 어느 조건이 연속된 한 구간에 모이나요? 반 번호 조건이 없으면 인덱스를 쓸 수 없다고 단정해도 될까요?",
    "answer": "2반의 마지막 이틀은 2반 구간 끝에 모입니다. 전체 반의 마지막 이틀은 반별로 흩어집니다. 뒤 열만으로도 인덱스를 이용하는 계획이 가능하므로 실행 계획에서 실제 선택을 확인합니다."
  }
}
---

세 지점에서 1일부터 5일까지 하루에 한 건씩 마감 기록을 남깁니다. 지점 번호가 앞이고 마감일이 뒤인 오름차순 인덱스에는 1번 지점의 5일치가 먼저, 이어서 2번과 3번 지점의 기록이 놓입니다.

2번 지점의 3일부터 5일까지를 찾으려면 (2, 3일)부터 (2, 5일)까지를 살핍니다. 첫 열의 값을 하나로 고정하니 두 번째 열의 범위가 끊기지 않고 모입니다.

지점에 관계없이 5일 기록만 필요하다면 각 지점 구간의 마지막 항목이 대상입니다. 날짜를 먼저 정렬한 인덱스라면 세 지점의 5일 기록이 한데 모입니다.

선두 열 조건이 빠져도 PostgreSQL 18에서는 지점 수가 적을 때 지점별로 필요한 곳을 다시 찾아가는 계획을 고를 수 있습니다. 실제 데이터 분포와 자주 쓰는 조건을 놓고 두 열 순서의 실행 계획을 비교합니다.
