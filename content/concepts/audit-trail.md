---
{
  "id": "audit-trail",
  "name": "감사 로그와 감사 추적",
  "aliases": [
    "감사 로그",
    "감사 추적",
    "Audit log",
    "Audit trail"
  ],
  "tags": [
    "감사 기록",
    "시간 순서",
    "작업 결과",
    "정보보안기사 학습"
  ],
  "domains": [
    "security"
  ],
  "definition": "감사 로그는 누가 언제 어디서 무엇을 시도했고 결과가 어땠는지를 나중에 검토할 수 있도록 남긴 기록입니다.",
  "summary": "권한을 바꾸려는 요청이 접수된 것과 실제로 권한이 바뀐 것은 다릅니다. 여러 기록을 같은 작업의 식별자로 연결해 시작부터 결과까지 순서대로 따라가는 것이 감사 추적입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "logs"
    },
    {
      "type": "related",
      "id": "separation-of-duties"
    },
    {
      "type": "related",
      "id": "opentelemetry-tracing"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST CSRC · Audit trail",
      "url": "https://csrc.nist.gov/glossary/term/audit_trail",
      "checked": "2026-12-12",
      "scope": "보안 관련 작업의 시작부터 결과까지 시간 순서대로 재구성하고 검토할 수 있는 기록의 의미"
    },
    {
      "title": "OWASP · Logging Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
      "checked": "2026-12-12",
      "scope": "Event attributes의 시각, 위치, 주체, 행위와 대상, 처리 결과, 관련 이벤트를 연결하는 상호작용 식별자"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 기술 자료를 대조하고 설명·예시와 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "학습 자료 관리 기록에 ‘문서 7 삭제 요청 접수’만 남았습니다. 이 문서가 삭제됐다고 판단할 수 있나요? 요청한 계정과 처리 결과를 나중에 연결하려면 어떤 항목을 더 남겨야 할까요?",
    "answer": "접수만으로 삭제 성공은 알 수 없습니다. 요청 계정과 시각, 처리 서비스, 작업과 대상, 최종 결과를 남기고 요청과 결과 기록에 같은 요청 식별자를 넣어 연결합니다."
  }
}
---

운영자가 원고 편집 권한을 바꾸는 관리 화면을 사용했습니다. 그날 처리한 권한 변경 요청은 두 건입니다. 기록에 ‘권한 변경’이라는 문구와 시각만 있다면 어떤 요청이 성공했는지 구분하기 어렵습니다.

오전 10시, 운영 계정 A가 관리 서비스에서 회원 B에게 편집 권한을 추가해 달라고 요청했습니다. 서비스는 요청 번호 31을 붙여 접수를 기록하고, 저장을 마친 뒤 같은 번호로 성공 결과를 남겼습니다.

그 사이에 들어온 요청 32는 대상 회원이 없어 실패했습니다. 기록 두 줄이 시간상 가깝더라도 같은 작업에 속한다고 단정할 수 없습니다. 요청 번호로 묶으면 각 요청의 시작과 결과를 따로 따라갈 수 있습니다.

개발할 때는 가상의 변경 두 건을 섞어 처리해 보세요. 나중에 기록만 읽고 어느 계정이 누구의 권한을 바꿨고 어떤 변경은 실패했는지 설명할 수 있어야 합니다.
