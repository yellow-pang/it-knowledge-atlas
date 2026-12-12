---
{
  "id": "shared-account-accountability",
  "name": "공유 계정과 행위 추적",
  "aliases": [
    "Shared Account",
    "Group Account"
  ],
  "tags": [
    "책임 추적",
    "사용 제한"
  ],
  "domains": [
    "security"
  ],
  "definition": "공유 계정은 여러 사람이 동일한 계정으로 활동하는 방식으로, 계정 식별자만으로 실제 작업자를 구분하기 어려워 사용 범위와 관리 조건이 필요합니다.",
  "summary": "여러 사람이 같은 권한을 가져야 한다는 요구와 하나의 계정을 함께 써야 한다는 요구를 나눠 봅니다. 개인별로 식별하면서 역할을 공유할 수 있습니다.",
  "relations": [
    {
      "id": "security-account-lifecycle",
      "type": "prerequisite"
    },
    {
      "id": "audit-trail",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST SP 800-53 Rev. 5 · Security and Privacy Controls",
      "url": "https://nvlpubs.nist.gov/NISTpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
      "scope": "AC-2의 그룹 구성원 변경과 AC-2(9)의 공유 및 그룹 계정 사용 조건",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "팀원이 모두 같은 보고서를 읽어야 합니다. 계정 하나를 함께 사용해야만 권한을 같게 줄 수 있을까요?",
    "answer": "각자 계정을 유지한 채 공통 역할이나 그룹에 읽기 권한을 주면 됩니다. 개인별 활동을 구분하면서 권한을 한곳에서 관리할 수 있습니다."
  }
}
---

세 명의 상담원이 창구별로 교대하며 같은 종류의 환불을 승인합니다. 기록에 공용 창구 계정만 남는다면 나중에 어느 상담원이 어떤 자료를 보고 판단했는지 알아내기 어렵습니다. 교대 시간에 두 직원이 함께 있었다면 근무표만으로도 부족합니다.

개인 계정에 같은 상담 역할을 주면 허용된 업무는 같으면서 기록에 작업자의 식별자를 남길 수 있습니다. 한 사람이 팀을 옮길 때에도 다른 사람의 사용을 중단하지 않고 그 사람의 역할만 조정할 수 있습니다.

공용 계정이 필요한 장비가 있다면 허용할 조건과 담당자를 정하고 실제 사용자를 연결할 기록을 마련합니다. 구성원이 바뀐 뒤에도 이전 사용자가 접근할 수 있는 상태가 남지 않는지 확인하는 절차도 필요합니다.
