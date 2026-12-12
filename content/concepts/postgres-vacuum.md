---
{
  "id": "postgres-vacuum",
  "name": "예전 행 버전을 정리하는 VACUUM",
  "aliases": [
    "VACUUM"
  ],
  "tags": [
    "PostgreSQL",
    "공간 재사용"
  ],
  "domains": [
    "database"
  ],
  "definition": "일반 VACUUM은 PostgreSQL에서 더 이상 보일 필요가 없는 이전 행 버전을 정리해 저장 공간을 다시 쓰게 하는 관리 작업입니다.",
  "summary": "수정이 잦은 표에서는 한 행을 바꿀 때마다 예전 버전이 남을 수 있습니다. 정리한 공간은 같은 표에 새 행을 쓸 때 쓸 수 있어 파일 크기가 그대로여도 효과가 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "mvcc"
    },
    {
      "type": "related",
      "id": "postgres-analyze"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/routine-vacuuming.html",
      "title": "PostgreSQL 18 · Routine Vacuuming",
      "scope": "일반 VACUUM의 행 버전 정리와 공간 재사용 및 자동 실행",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "메시지 보관 기간이 지나 매일 백만 건씩 지웁니다. 파일 크기가 몇 주째 비슷하다는 사실만으로 정리 실패를 판단할 수 있나요?",
    "answer": "새로 받은 메시지가 정리된 자리를 쓰면 크기가 유지될 수 있습니다. 남은 이전 버전의 추정치와 자동 정리 내역, 실제 증가량을 확인합니다."
  }
}
---

재고를 8개에서 7개로 바꿨습니다. 수정 전에 읽기를 시작한 거래가 여전히 8개로 보아야 한다면 예전 버전을 즉시 지울 수 없습니다.

어떤 거래도 그 버전을 볼 필요가 없게 되면 VACUUM이 정리할 수 있습니다. 남은 빈자리가 충분하면 같은 표에 다음 행 버전을 저장할 때 파일을 더 늘리지 않아도 됩니다.

따라서 삭제 건수만큼 파일이 작아질 것으로 기대하면 정리 결과를 잘못 판단할 수 있습니다. 일반 작업은 주로 표 안에서 빈 공간을 다시 쓰게 하며 파일 끝에 비어 있는 부분 등은 반환할 수도 있습니다.

자동 정리 기능이 켜져 있어도 오래된 읽기 작업이 버전을 계속 붙들면 정리가 지연됩니다. 변경량, 실행 기록, 오래 열린 트랜잭션을 함께 봅니다.
