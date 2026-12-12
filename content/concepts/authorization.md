---
{
  "id": "authorization",
  "name": "접근 권한 확인과 인가",
  "aliases": [
    "Authorization",
    "인가",
    "권한 검사"
  ],
  "tags": [
    "접근 제어",
    "소유자",
    "공유 설정"
  ],
  "domains": [
    "security"
  ],
  "definition": "인가는 어떤 주체가 특정 대상에 원하는 작업을 해도 되는지 규칙에 따라 결정하는 일입니다.",
  "summary": "한 노트를 읽을 수 있는 사람도 내용을 고치거나 다른 사람에게 공유할 권한은 없을 수 있습니다. 대상과 행동을 함께 따져야 합니다.",
  "relations": [
    {
      "id": "authentication",
      "type": "prerequisite"
    },
    {
      "id": "authentication",
      "type": "compare"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OWASP · Authorization Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
      "checked": "2026-12-12",
      "scope": "인증과 인가 구분, 매 요청의 권한 확인 및 기본 거부 원칙"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료를 대조하고 설명과 회상 과제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "수아는 공유받은 노트를 읽을 수만 있고 소유자만 편집할 수 있습니다. 수아가 로그인한 뒤 노트를 열고 수정 요청을 보내면 각각 어떤 결정을 내려야 할까요?",
    "answer": "수아의 계정을 확인한 뒤 공유된 노트의 읽기는 허용합니다. 편집은 소유자에게만 허용되므로 수아의 수정 요청은 거절합니다. 두 요청이 같은 사용자에게서 와도 작업이 다릅니다."
  }
}
---

민준이 쓴 학습 노트를 수아가 함께 읽기로 했습니다. 민준은 수아에게 이 노트 한 편의 읽기만 허용합니다.

수아가 노트를 열면 서비스는 누가 요청했는지, 어느 노트를 대상으로 하는지, 어떤 작업을 하려는지를 확인합니다. 공유 목록의 수아에게 읽기 권한이 있으므로 내용을 보여 줍니다.

같은 화면에서 오탈자를 고쳐 저장하려고 하면 대상은 그대로지만 작업이 읽기에서 수정으로 바뀝니다. 이 규칙에서는 수정할 수 없습니다.

다음 날 민준이 공유를 해제했다면 수아가 이미 로그인해 있어도 새로 읽는 요청은 허용되지 않습니다. 그래서 서버는 로그인을 마친 뒤에도 요청마다 현재의 권한을 확인합니다.
