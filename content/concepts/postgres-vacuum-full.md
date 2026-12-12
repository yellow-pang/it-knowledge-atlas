---
{
  "id": "postgres-vacuum-full",
  "name": "테이블을 다시 쓰는 VACUUM FULL",
  "aliases": [
    "VACUUM FULL"
  ],
  "tags": [
    "PostgreSQL",
    "디스크 공간"
  ],
  "domains": [
    "database"
  ],
  "definition": "VACUUM FULL은 남겨야 할 행을 새 파일에 모아 쓰고 기존 파일을 교체해 테이블의 빈 공간을 운영체제에 돌려주는 작업입니다.",
  "summary": "대량 정리 후 표가 작게 유지될 때 공간 회수에 도움이 됩니다. 작업 동안 새 파일을 둘 자리와 읽기까지 멈출 수 있는 시간을 확보해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "postgres-vacuum"
    },
    {
      "type": "related",
      "id": "locking"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/routine-vacuuming.html",
      "title": "PostgreSQL 18 · Routine Vacuuming",
      "scope": "VACUUM FULL의 파일 재작성 비용과 배타적 잠금",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "매일 밤 임시 집계 행을 지우고 다음 날 비슷한 양을 채웁니다. 매일 VACUUM FULL을 예약할 이유가 충분할까요?",
    "answer": "회수한 공간이 다음 날 다시 필요해집니다. 파일 재작성과 잠금 비용까지 들므로 일반 정리로 필요한 자리가 확보되는지 먼저 확인합니다."
  }
}
---

한시적으로 수집한 행사 기록의 대부분을 삭제한 뒤 상세 조회에 필요한 일부만 남겼습니다. 내년에도 같은 양이 들어올 예정이 없다면 큰 파일을 계속 유지하는 비용을 따질 수 있습니다.

일반 정리 후 빈자리가 파일 가운데 흩어져 있으면 끝부분만 줄이기 어렵습니다. VACUUM FULL은 남길 자료를 모아 다시 쓰므로 파일 전체에 흩어진 빈자리를 줄일 수 있습니다.

기존 파일을 교체할 때까지 새 사본이 차지할 공간이 추가로 필요합니다. 디스크가 거의 가득 찼다면 정리 후 예상 용량만 계산하고 시작해서는 곤란합니다.

대상 테이블에 ACCESS EXCLUSIVE 잠금도 필요합니다. 조회를 포함한 다른 접근이 기다리므로 작업 시간을 정하고, 곧 다시 커질 표라면 일반 정리로 자리를 재사용하는 편이 나은지 비교합니다.
