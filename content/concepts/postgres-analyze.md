---
{
  "id": "postgres-analyze",
  "name": "PostgreSQL 통계 갱신",
  "aliases": [
    "ANALYZE 명령",
    "플래너 통계",
    "Planner Statistics"
  ],
  "tags": [
    "표본",
    "행 수 추정",
    "통계 수집"
  ],
  "domains": [
    "database"
  ],
  "definition": "PostgreSQL의 ANALYZE 명령은 표 안의 값이 어떻게 분포하는지 조사해 조회 계획을 고를 때 쓰는 통계를 갱신합니다.",
  "summary": "대부분이던 상태가 드물어지면 예전 통계로 계산한 예상 행 수가 실제와 크게 달라질 수 있습니다. 계획용 통계를 갱신하는 명령과 쿼리를 실제 실행해 관측하는 옵션을 구분합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "query-plan"
    },
    {
      "type": "related",
      "id": "partial-index"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · ANALYZE · Notes",
      "url": "https://www.postgresql.org/docs/18/sql-analyze.html",
      "checked": "2026-12-12",
      "scope": "대형 표의 임의 표본 추출과 근사치, 데이터 변화 후 통계 갱신"
    },
    {
      "title": "PostgreSQL 18 · EXPLAIN · ANALYZE",
      "url": "https://www.postgresql.org/docs/18/sql-explain.html",
      "checked": "2026-12-12",
      "scope": "ANALYZE 옵션이 있는 EXPLAIN의 실제 쿼리 실행"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "완료되지 않은 주문의 예상 출력은 4만 행인데 같은 단순 조회를 실제 실행하면 400행입니다. 대규모 상태 변경 직후라면 어떤 통계를 확인해야 하나요? 예상값은 실제값의 몇 배인가요? 통계를 갱신하면 반드시 같아질까요?",
    "answer": "예상값이 실제의 100배입니다. 주문 상태별 분포가 바뀐 뒤 통계가 갱신됐는지 확인합니다. 큰 표는 표본을 쓰므로 최신 통계도 정확한 개수를 보장하지 않습니다."
  }
}
---

강좌 신청 10만 건 중 8만 건이 접수 대기였습니다. 일괄 처리 뒤에는 대기가 100건만 남았습니다. 조건은 여전히 ‘대기 상태인 행을 찾아라’입니다.

예전 통계를 참고하면 계획기는 표의 대부분을 반환할 것으로 보고 전체를 차례로 읽는 쪽을 택할 수 있습니다. 실제로 100건이라면 상태 인덱스로 필요한 행을 찾는 쪽이 더 유리할 수도 있습니다.

PostgreSQL에서는 자동으로 통계를 갱신하기도 합니다. 일괄 처리 직후라면 갱신 시점을 확인하고 필요할 때 ANALYZE로 해당 표의 통계를 수집합니다. 큰 표에서는 일부 행을 뽑아 조사하므로 추정에는 오차가 남습니다.

실습용 조회에서 EXPLAIN ANALYZE로 예상 행 수와 실제 행 수를 비교합니다. 여기서 ANALYZE는 쿼리를 실행해 측정하는 옵션입니다. 이름이 같아도 표의 통계를 갱신하는 독립 명령과 하는 일이 다릅니다.
