---
{
  "id": "nested-loop-join",
  "name": "중첩 루프 조인",
  "aliases": [
    "Nested Loop Join",
    "중첩 반복 조인",
    "NL 조인"
  ],
  "tags": [
    "바깥 입력",
    "안쪽 입력",
    "반복 횟수"
  ],
  "domains": [
    "database"
  ],
  "definition": "중첩 루프 조인은 바깥쪽 입력에서 행을 하나씩 꺼낼 때마다 안쪽 입력에서 조건을 만족하는 짝을 찾는 방식입니다.",
  "summary": "한 회원의 대출을 찾는 일을 회원 수만큼 반복합니다. 안쪽에서 매번 읽는 범위가 작으면 효율적일 수 있습니다. 각 반복이 싸 보여도 반복 횟수가 많으면 전체 작업이 커집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-join"
    },
    {
      "type": "prerequisite",
      "id": "query-plan"
    },
    {
      "type": "related",
      "id": "database-index"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 51.5 Planner/Optimizer",
      "url": "https://www.postgresql.org/docs/18/planner-optimizer.html",
      "checked": "2026-12-12",
      "scope": "중첩 루프에서 바깥 행의 값으로 안쪽 인덱스를 탐색하는 방식"
    },
    {
      "title": "PostgreSQL 18 · 14.1.2 EXPLAIN ANALYZE",
      "url": "https://www.postgresql.org/docs/18/using-explain.html",
      "checked": "2026-12-12",
      "scope": "실행 계획에서 loops와 반복당 평균 출력 행 수의 관계"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "중첩 루프의 바깥 입력이 4행입니다. 각 행마다 안쪽 탐색을 한 번씩 수행하고 안쪽 출력은 차례로 0, 2, 1, 5행입니다. 안쪽 노드의 실행 횟수, 한 번당 평균 출력, 출력 행 합계는 얼마인가요?",
    "answer": "실행은 네 번이고 합계는 0＋2＋1＋5로 8행입니다. 한 번당 평균은 8을 4로 나눈 2행입니다. 평균이 2행이라도 첫 실행에는 짝이 없었습니다."
  }
}
---

사서가 회원 2명에 대한 대출 내역을 찾습니다. 첫 회원은 3건, 다음 회원은 1건입니다. 회원 번호가 같은 행끼리 연결하는 내부 조인을 생각해 봅시다.

회원 목록이 바깥쪽 입력이고 대출 목록이 안쪽 입력입니다. 첫 회원의 번호로 대출을 찾아 세 쌍을 만들고 다음 회원의 번호로 한 쌍을 더 만듭니다.

PostgreSQL 실행 계획에서 안쪽 탐색 노드의 실제 실행 횟수인 loops가 2이고 한 번당 평균 출력이 2행이라면 모두 네 행을 내보냈다는 뜻입니다. 두 회원이 똑같이 두 권씩 빌렸다는 뜻까지 담고 있지는 않습니다.

대출 표에 회원 번호 인덱스가 있다면 해당 회원의 대출이 있는 범위로 바로 갈 수 있습니다. 반면 안쪽 표 1만 행을 매번 끝까지 비교한다면 회원 2명에 대해 2만 번, 200명에 대해서는 200만 번의 비교가 필요합니다.
