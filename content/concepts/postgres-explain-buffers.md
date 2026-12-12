---
{
  "id": "postgres-explain-buffers",
  "name": "PostgreSQL 버퍼 사용량 읽기",
  "aliases": [
    "EXPLAIN BUFFERS",
    "버퍼 통계",
    "shared hit"
  ],
  "tags": [
    "블록 접근",
    "공유 버퍼",
    "실행 계획 해석"
  ],
  "domains": [
    "database"
  ],
  "definition": "PostgreSQL의 EXPLAIN에서 BUFFERS는 실행 단계가 어떤 종류의 저장 블록에 얼마나 접근했는지 보여 주는 옵션입니다.",
  "summary": "블록을 요청할 때 이미 공유 버퍼에 있었는지, 새로 읽어 들였는지 나눠 봅니다. 상위 단계에는 아래 단계의 접근도 포함되므로 모든 줄을 단순히 합치면 같은 일을 여러 번 셉니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "query-plan"
    },
    {
      "type": "related",
      "id": "cpu-cache"
    },
    {
      "type": "related",
      "id": "nested-loop-join"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · EXPLAIN · BUFFERS",
      "url": "https://www.postgresql.org/docs/18/sql-explain.html",
      "checked": "2026-12-12",
      "scope": "공유 블록의 hit·read 의미와 상위 노드의 자식 사용량 포함 규칙"
    },
    {
      "title": "PostgreSQL 18 · 14.1 Using EXPLAIN",
      "url": "https://www.postgresql.org/docs/18/using-explain.html",
      "checked": "2026-12-12",
      "scope": "실제 실행의 버퍼 통계가 서로 다른 블록 수가 아닌 접근 횟수라는 점"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "실행 계획의 가장 위 단계에 shared hit=70, read=10이 나타납니다. 그 아래 단계에는 shared hit=50이 있습니다. 전체 공유 버퍼 적중은 몇 회인가요? 총 80개의 서로 다른 블록을 읽었다고 볼 수 있을까요?",
    "answer": "상위 값에 아래 단계가 포함되어 적중은 70회입니다. 적중과 읽기 횟수를 더하면 80회이지만 같은 블록을 반복해서 접근할 수 있으므로 고유한 블록 수는 알 수 없습니다."
  }
}
---

실습용 회원 조회에 EXPLAIN (ANALYZE, BUFFERS)를 사용했습니다. 원본 표와 인덱스는 행 하나씩만 따로 읽기보다 여러 데이터를 담은 일정 크기의 블록 단위로 접근합니다.

실행 단계에 shared hit=12 read=3이 표시됐다고 합시다. 필요한 블록이 PostgreSQL 공유 버퍼에 이미 있었던 경우가 12회이고, 그 바깥에서 읽어 들인 경우가 3회입니다.

같은 조회를 한 번 더 실행하면 앞서 읽어 둔 블록 덕분에 적중이 늘 수 있습니다. 그래도 같은 곳을 지나치게 자주 방문한다면 읽어 들이는 횟수만 줄고 처리할 일은 여전히 많습니다.

최상위 단계에서 적중이 12회이고 그 아래 인덱스 탐색에서 5회라면 합계가 17회라고 보고하지 않습니다. 이미 포함된 5회가 어느 작업에서 생겼는지 찾으려면 아래 단계를 봅니다.
