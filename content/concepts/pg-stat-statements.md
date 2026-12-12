---
{
  "id": "pg-stat-statements",
  "name": "pg_stat_statements로 조회 부담 비교하기",
  "aliases": [
    "pg_stat_statements",
    "쿼리 누적 통계",
    "SQL 실행 통계"
  ],
  "tags": [
    "호출 횟수",
    "평균 실행 시간",
    "누적 실행 시간"
  ],
  "domains": [
    "database"
  ],
  "definition": "pg_stat_statements는 PostgreSQL에서 비슷한 구조의 SQL 문을 묶어 호출 횟수와 실행 시간 등을 누적하는 확장 모듈입니다.",
  "summary": "한 번에 오래 걸리는 조회와 짧지만 자주 불려 누적 시간이 큰 조회를 구별합니다. 같은 기간의 실행 횟수와 누적 시간 차이를 비교하면 개선할 대상을 고르기 쉽습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "query-plan"
    },
    {
      "type": "related",
      "id": "metrics"
    },
    {
      "type": "related",
      "id": "keyset-pagination"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · F.32 pg_stat_statements",
      "url": "https://www.postgresql.org/docs/18/pgstatstatements.html",
      "checked": "2026-12-12",
      "scope": "통계 행의 구분 기준과 상수 정규화, calls·total_exec_time·mean_exec_time의 정의 및 단위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "통계가 초기화되거나 항목이 사라지지 않은 같은 시간 동안 A는 200회에 총 600ms, B는 4회에 총 400ms가 늘었습니다. 한 번 평균이 큰 문장과 누적 시간이 큰 문장은 각각 무엇인가요? A의 최장 실행 시간도 계산할 수 있을까요?",
    "answer": "A는 평균 3ms이고 B는 평균 100ms라 한 번 평균은 B가 큽니다. 누적 시간은 A가 큽니다. 합계와 횟수만으로 개별 실행의 최댓값은 알 수 없습니다."
  }
}
---

도서 상세 조회는 평균 2밀리초, 월간 보고서는 평균 300밀리초입니다. 어느 쪽이 데이터베이스 실행 시간을 더 많이 쓰는지 살펴봅니다.

pg_stat_statements에서 calls는 실행 횟수이고 total_exec_time은 실행에 쓴 누적 밀리초입니다. 같은 데이터베이스와 사용자에서 상수만 다른 비슷한 문장은 한 항목으로 집계될 수 있습니다.

동일한 통계 항목을 두 시점에 읽어 그 사이의 증가량을 계산합니다. 이 기간에 상세 조회가 1만 번, 보고서가 10번이고 앞의 평균이 이 기간의 값이라면 각각 2만 밀리초와 3천 밀리초입니다. 상세 조회의 누적 시간이 더 깁니다.

중간에 통계가 초기화됐거나 해당 항목이 빠졌다가 다시 생기면 두 값의 차이를 그대로 쓰기 어렵습니다. SQL 실행 시간이 짧아도 앱에서 연결을 기다리거나 화면을 그리는 시간이 길 수 있으므로 사용자 대기 시간도 따로 잽니다.
