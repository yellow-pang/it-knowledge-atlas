---
{
  "id": "security-account-lifecycle",
  "name": "계정 수명 주기 관리",
  "aliases": [
    "Account Management",
    "계정 생명주기"
  ],
  "tags": [
    "권한 검토",
    "입사 이동 퇴사"
  ],
  "domains": [
    "security"
  ],
  "definition": "계정 수명 주기 관리는 계정의 필요성을 승인하고 생성한 뒤 역할 변화에 따라 권한을 조정하고 더 이상 필요하지 않을 때 사용을 끝내는 과정입니다.",
  "summary": "계정을 처음 만들 때뿐 아니라 담당 업무가 바뀔 때도 어떤 권한을 남겨야 하는지 확인합니다. 주기적인 검토와 인사 변경에 따른 처리를 함께 둡니다.",
  "relations": [
    {
      "id": "least-privilege",
      "type": "prerequisite"
    },
    {
      "id": "role-based-access",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST SP 800-53 Rev. 5 · Security and Privacy Controls",
      "url": "https://nvlpubs.nist.gov/NISTpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
      "scope": "AC-2의 계정 관리자 지정과 승인, 생성·수정·비활성화·제거 및 인사 변경 연계",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "부서 그룹에서는 빠졌는데 특정 문서를 계속 편집할 수 있습니다. 어떤 부여 경로가 더 있을까요?",
    "answer": "다른 그룹이나 문서에 직접 지정된 권한이 남았을 수 있습니다. 실제 접근 권한을 구성하는 경로 전체를 검토합니다."
  }
}
---

구매팀 직원이 교육팀으로 옮겼습니다. 교육 시스템에는 바로 접근할 수 있게 됐지만 예전 발주 승인 권한도 남았습니다. 두 부서의 요청을 각각 따로 처리하면 필요한 새 권한만 추가하고 옛 역할을 정리하지 못할 수 있습니다.

이동 통보를 받는 담당자와 기존 권한을 검토할 사람을 정합니다. 그룹에 속해 받은 권한과 직접 부여된 권한을 모두 확인하고 인수인계 때문에 연장이 필요하면 범위와 종료 시점을 기록합니다.

퇴사 시에는 로그인을 먼저 중단해야 해도 과거 업무 기록을 확인하기 위해 식별 정보가 필요한 경우가 있습니다. 계정을 사용할 수 없게 하는 단계와 자료를 보존하거나 정리하는 단계는 정해 둔 절차에 따라 구분합니다.
