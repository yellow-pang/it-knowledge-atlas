---
{
  "id": "security-change-access",
  "name": "운영 변경 권한 제한",
  "aliases": [
    "Access Restrictions for Change",
    "구성 변경 권한"
  ],
  "tags": [
    "운영 권한",
    "변경 승인"
  ],
  "domains": [
    "security"
  ],
  "definition": "운영 변경 권한 제한은 시스템 구성이나 실행 환경을 바꿀 수 있는 대상과 허용할 작업을 정하고 그 경계를 실제로 적용하는 통제입니다.",
  "summary": "설정을 조회하는 권한과 값을 바꾸는 권한은 구분할 수 있습니다. 변경 승인 절차와 실제 쓰기 권한이 같은 범위를 다루는지 점검합니다.",
  "relations": [
    {
      "id": "security-change-impact",
      "type": "prerequisite"
    },
    {
      "id": "separation-of-duties",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST SP 800-53 Rev. 5 · Security and Privacy Controls",
      "url": "https://nvlpubs.nist.gov/NISTpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
      "scope": "CM-5의 물리적·논리적 변경 제한 정의와 승인, 적용 및 문서화",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "팀원이 운영 화면은 읽기 전용이지만 자동 실행 작업에서는 전체 구성을 바꿀 수 있습니다. 무엇을 재검토할까요?",
    "answer": "사용자가 제어할 수 있는 자동 실행 경로의 변경 권한까지 검토합니다. 화면에 적용한 제한이 전체 변경 범위를 대표하지 않을 수 있습니다."
  }
}
---

상담원은 장애 문의에 답하려고 현재 서비스 운영 시간을 확인해야 합니다. 하지만 접수 마감 시각을 직접 변경할 필요는 없습니다. 같은 설정 화면을 쓴다는 이유로 읽기와 변경 권한을 모두 주면 업무 범위를 넘게 됩니다.

상담원은 승인된 값을 조회하고 운영 담당자는 변경 절차에 따라 허용된 항목만 고치도록 범위를 나눕니다. 화면에서 처리하는 경로와 운영 자동화가 사용하는 경로 모두 같은 정책을 적용하는지 확인합니다.

변경 요청서가 적절히 승인됐어도 실제 변경 대상이나 적용한 값이 승인 내용과 다를 수 있습니다. 적용 결과와 담당 기록을 대조합니다. 장비를 직접 교체하는 현장 작업에도 물리적 접근 권한이 관련될 수 있습니다.
