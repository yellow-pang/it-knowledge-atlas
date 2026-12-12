---
{
  "id": "point-in-time-recovery",
  "name": "특정 시점 복구",
  "aliases": [
    "PITR",
    "Point-in-Time Recovery",
    "시점 복구"
  ],
  "tags": [
    "기본 백업",
    "연속 아카이빙",
    "변경 로그",
    "정보처리기사 학습"
  ],
  "domains": [
    "database"
  ],
  "definition": "특정 시점 복구는 이전 백업을 바탕으로 변경 로그를 목표 시점까지만 재생해 그때의 데이터 상태를 되살리는 방법입니다.",
  "summary": "실수로 삭제한 내역까지 커밋했다면 최신 로그를 끝까지 재생해도 삭제는 그대로입니다. 삭제 직전으로 되돌리면 그 뒤의 정상 기록도 빠지므로 복구할 범위를 먼저 정해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "write-ahead-log"
    },
    {
      "type": "related",
      "id": "recovery-objectives"
    },
    {
      "type": "related",
      "id": "disaster-recovery-strategies"
    },
    {
      "type": "related",
      "id": "database-checkpoint"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 25.3 Continuous Archiving and Point-in-Time Recovery",
      "url": "https://www.postgresql.org/docs/18/continuous-archiving.html",
      "checked": "2026-12-12",
      "scope": "25.3에서 물리 기본 백업과 백업 시작까지 거슬러 올라가는 연속된 WAL, 클러스터 단위 복원과 재생 중단"
    },
    {
      "title": "PostgreSQL 18 · 19.5 Write Ahead Log",
      "url": "https://www.postgresql.org/docs/18/runtime-config-wal.html",
      "checked": "2026-12-12",
      "scope": "19.5.6의 recovery_target_time과 recovery_target_inclusive에서 목표 시각과 해당 시각의 트랜잭션 포함 여부"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 예시, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "정오에 끝난 기본 백업이 있습니다. 13시 10분에 정상 등록, 13시 12분에 잘못된 삭제, 13시 14분에 정상 수정이 커밋됐습니다. 13시 11분까지 복구하면 어느 변경이 남나요? 필요한 로그 한 구간이 빠졌다면 어떨까요?",
    "answer": "13시 10분의 등록은 남고 삭제와 그 뒤의 수정은 반영되지 않습니다. 필요한 구간의 로그를 다른 사본에서도 구할 수 없다면 그 백업으로는 목표 시점까지 이어서 재생할 수 없습니다."
  }
}
---

오전 9시에 PostgreSQL 물리 기본 백업이 끝났습니다. 9시 20분에 신청 두 건이 등록됐고, 9시 25분에는 실수로 신청 표의 모든 행을 지웠습니다. 9시 30분에는 다른 표에 새 강좌가 추가됐습니다. 각 시각은 변경이 확정된 때입니다.

일반적인 장애 복구로 최신 상태를 만들면 잘못된 삭제까지 다시 적용됩니다. 신청을 찾으려면 별도 환경에 기본 백업을 복원하고 변경 로그를 9시 24분까지만 재생해 봅니다. 백업 시작 시점부터 목표 시점에 이르기까지 필요한 WAL이 빠짐없이 있어야 합니다.

이 방식은 같은 PostgreSQL 서버가 한데 관리하는 데이터베이스 전체인 클러스터를 해당 시점으로 복원합니다. 따라서 두 신청은 있지만 9시 30분의 강좌는 없습니다.

신청만 되찾고 싶다면 복원본과 현재 데이터를 비교해 필요한 행을 식별합니다. 복원본 전체로 현재 자료를 교체하면 이후의 정상 변경까지 잃게 됩니다.
