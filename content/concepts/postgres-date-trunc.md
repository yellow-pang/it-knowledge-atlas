---
{
  "id": "postgres-date-trunc",
  "name": "DATE_TRUNC로 기간 묶기",
  "aliases": [
    "DATE_TRUNC"
  ],
  "tags": [
    "기간 집계",
    "월별 매출"
  ],
  "domains": [
    "database"
  ],
  "definition": "DATE_TRUNC는 시각에서 지정한 단위보다 작은 부분을 기간의 시작값으로 맞추는 함수입니다.",
  "summary": "월별 거래를 묶을 때 달 번호만 추출하면 여러 해의 1월이 섞입니다. 연도까지 남는 월 시작 시각을 기준으로 쓰면 한 달씩 구별할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "postgres-timestamptz"
    },
    {
      "type": "prerequisite",
      "id": "sql-aggregate"
    },
    {
      "type": "related",
      "id": "sql-rollup"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/functions-datetime.html",
      "title": "PostgreSQL 18 · Date/Time Functions and Operators",
      "scope": "기간 단위 아래 값을 초기화하는 동작과 timestamptz의 집계 시간대",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 시간대에서 2025년 3월과 2026년 3월의 전표를 합치지 않으려면 월 번호와 월 시작 날짜 중 어느 것을 쓸까요?",
    "answer": "연도가 남아 있는 월 시작 날짜를 씁니다. 각각 2025년 3월 1일과 2026년 3월 1일로 구별됩니다."
  }
}
---

정산 부서가 매월 한국 시간 첫날 자정부터 매출을 셉니다. 2026년 1월 31일 16시 UTC에 결제한 주문은 서울에서 이미 2월 1일 새벽 1시입니다.

거래 시각 paid_at이 timestamptz일 때 date_trunc('month', paid_at, 'Asia/Seoul')로 묶습니다. 이 주문의 기준 시점은 서울의 2월 1일 0시입니다. 2월 말에 결제한 주문도 서울 시간으로 2월 안에 있다면 같은 묶음입니다.

이 결과도 한 시점입니다. UTC로 출력하면 월의 시작이 1월 31일 15시로 보입니다. 집계에 쓴 지역과 보고서에 표시할 지역을 모두 맞춰야 혼동을 줄일 수 있습니다.

가장 가까운 달을 고르는 계산이 아니므로 2월 28일 밤 거래가 3월로 반올림되지는 않습니다.
