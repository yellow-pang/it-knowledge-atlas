---
{
  "id": "separate-query-command",
  "name": "조회 함수와 변경 함수 분리",
  "aliases": [
    "Separate Query from Modifier"
  ],
  "tags": [
    "리팩터링"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "조회와 변경 분리는 정보를 돌려주는 역할과 관찰 가능한 상태를 바꾸는 역할을 서로 다른 함수에 두는 기법입니다.",
  "summary": "읽기만 해도 상태가 달라지면 같은 정보를 여러 곳에서 확인하기 어렵습니다. 한 번에 보장해야 하는 작업을 분리해도 되는지는 따져야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "refactoring"
    },
    {
      "type": "related",
      "id": "http-idempotency"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Separate Query from Modifier",
      "url": "https://refactoring.com/catalog/separateQueryFromModifier.html",
      "checked": "2026-12-12",
      "scope": "조회와 상태 수정 분리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "목록 미리 보기를 여러 번 열자 다운로드 가능 횟수가 줄었습니다. 어느 동작을 분리할까요?",
    "answer": "남은 횟수를 보여 주는 조회와 실제 다운로드 시 횟수를 차감하는 처리를 나눕니다. 미리 보기에서는 조회만 합니다."
  }
}
---

수신함에서 읽지 않은 알림 수를 구하는 함수가 조회한 알림을 모두 읽음으로 바꿉니다. 처음 호출한 상단 메뉴에는 5가 나오지만 바로 다음에 호출한 본문에는 0이 나옵니다.

개수를 읽는 함수에서는 상태를 건드리지 않습니다. 사용자가 실제로 항목을 열고 확인했을 때 읽음 처리 함수를 호출합니다. 화면이 다시 그려지더라도 개수를 읽는 것만으로 새 알림이 사라지지 않습니다.

반면 남은 좌석 확인과 좌석 확보를 독립된 두 요청으로 떼면 그사이에 다른 사람이 같은 좌석을 잡을 수 있습니다. 반드시 함께 보호할 변경은 하나의 원자적 작업 안에서 처리합니다.
