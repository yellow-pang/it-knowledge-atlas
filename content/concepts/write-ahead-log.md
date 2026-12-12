---
{
  "id": "write-ahead-log",
  "name": "선행 기록 로그와 재실행",
  "aliases": [
    "WAL",
    "Write-Ahead Logging",
    "선행 로그 기록"
  ],
  "tags": [
    "REDO",
    "영속성",
    "장애 복구",
    "정보처리기사 학습"
  ],
  "domains": [
    "database"
  ],
  "definition": "선행 기록은 데이터 파일의 변경을 영구 저장소에 쓰기 전에 그 변경을 재현할 로그부터 영구 저장소에 기록하는 원칙입니다.",
  "summary": "커밋이 끝나도 방금 바뀐 모든 데이터 페이지가 이미 디스크에 있는 것은 아닙니다. 장애 뒤에 로그를 읽어 아직 반영되지 않은 변경을 재실행할 수 있기 때문입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "acid"
    },
    {
      "type": "related",
      "id": "secondary-storage"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 28.3 Write-Ahead Logging",
      "url": "https://www.postgresql.org/docs/18/wal-intro.html",
      "checked": "2026-12-12",
      "scope": "28.3에서 변경 로그와 데이터 파일의 기록 순서, 커밋마다 모든 데이터 페이지를 기록할 필요가 없는 이유와 REDO"
    },
    {
      "title": "PostgreSQL 18 · 19.5 Write Ahead Log",
      "url": "https://www.postgresql.org/docs/18/runtime-config-wal.html",
      "checked": "2026-12-12",
      "scope": "19.5의 synchronous_commit과 fsync에서 로컬 영속성을 보장하는 커밋 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 예시, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "로컬 내구성을 보장하는 설정에서 예약 두 건을 함께 커밋했습니다. 장애 시점에 두 건 중 하나의 데이터 페이지만 최신이고 로그는 온전합니다. 최신이 아닌 쪽은 어떻게 복원할까요? 변경 로그보다 데이터 페이지를 먼저 영구 저장해도 될까요?",
    "answer": "복구 과정에서 WAL의 변경 기록을 읽고 아직 반영되지 않은 쪽을 재실행합니다. 데이터 페이지에 담긴 변경을 설명하는 로그는 해당 페이지보다 먼저 영구 저장해야 합니다."
  }
}
---

수강 신청을 받으면서 신청 표에 한 행을 추가하고 남은 자리를 5개에서 4개로 바꿉니다. 변경된 데이터가 들어 있는 두 저장 단위를 각각 신청 페이지와 잔여 좌석 페이지라고 부르겠습니다.

PostgreSQL에서 일반 테이블을 쓰고, 로컬 디스크에 로그가 안전하게 저장된 뒤 커밋 성공을 알리는 설정이라고 합시다. 변경 내용을 재현하는 로그는 그에 해당하는 데이터 페이지를 디스크에 쓰기 전에 저장됩니다.

커밋이 끝난 뒤 신청 페이지만 디스크에 반영된 순간에 서버가 멈췄습니다. 디스크의 잔여 좌석은 여전히 5개입니다. 로그가 온전하다면 재시작할 때 좌석을 바꾼 기록을 찾아 필요한 변경을 다시 적용합니다. 복구한 뒤에는 4개가 됩니다.

이처럼 로그를 따라 변경을 다시 적용하는 과정을 REDO라고 합니다. 커밋할 때마다 여기저기 흩어진 모든 데이터 페이지를 즉시 써야 하는 부담을 줄일 수 있습니다.
