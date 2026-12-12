---
{
  "id": "deny-by-default",
  "name": "기본 거부 원칙",
  "aliases": [
    "Deny by default",
    "Default deny",
    "기본 차단"
  ],
  "tags": [
    "인가",
    "접근 정책",
    "권한 확인",
    "정보보안기사 학습"
  ],
  "domains": [
    "security"
  ],
  "definition": "기본 거부는 요청한 작업을 허용하는 근거가 없으면 접근을 거부하도록 정하는 원칙입니다.",
  "summary": "새 기능이 생겨도 기존 역할에 권한이 저절로 생기지 않습니다. 허용할 대상과 작업의 조건을 정하고 서버가 요청을 받을 때마다 이 조건을 확인하게 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "authorization"
    },
    {
      "type": "related",
      "id": "least-privilege"
    },
    {
      "type": "related",
      "id": "attribute-based-access-control"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OWASP · Authorization Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
      "checked": "2026-12-12",
      "scope": "Deny by Default, Validate the Permissions on Every Request, Never Rely on Client-Side Access Control Checks의 접근 정책과 요청별 확인 원칙"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 기술 자료를 대조하고 설명·예시와 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "회의실 예약 앱에서 회원에게 자신의 예약 조회와 취소를 허용합니다. 새로 추가된 일괄 취소 작업에는 적용할 허용 규칙이 없습니다. 회원이 로그인했고 화면에 일괄 취소 버튼이 보인다면 서버는 어떻게 판단해야 할까요?",
    "answer": "일괄 취소 권한을 확인할 근거가 없어 거부합니다. 로그인과 버튼 표시는 그 작업의 권한을 부여하지 않으며 자신의 예약 취소 허용이 다른 예약까지 포괄하지 않습니다."
  }
}
---

강의 서비스의 조교는 담당 강좌의 출석부를 조회할 수 있습니다. 한 학기 뒤에 모든 강좌의 출석부를 한 파일로 내보내는 기능이 생겼습니다. 정책에는 아직 이 기능에 관한 내용이 없습니다.

기본 거부 원칙을 적용하면 내보내기 요청을 거절합니다. 조교에게 허용한 대상은 담당 강좌이고 허용한 작업은 조회입니다. 전체 강좌의 자료를 한꺼번에 내보내는 작업까지 허용했다는 근거는 없습니다.

먼저 어떤 담당자에게 어느 범위의 내보내기를 허용할지 결정합니다. 정책을 추가한 뒤에는 서버가 매 요청에서 대상과 작업을 확인합니다. 화면에서 버튼을 감추는 것은 사용자가 가능한 기능을 찾는 데 도움이 됩니다.

승인된 범위의 요청과 그 범위를 벗어난 요청을 함께 시험합니다. 규칙을 아직 만들지 않은 새 작업도 시험 목록에 넣으면 기본 동작이 의도대로 유지되는지 알 수 있습니다.
