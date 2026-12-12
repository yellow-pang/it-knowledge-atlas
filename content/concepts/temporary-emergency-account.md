---
{
  "id": "temporary-emergency-account",
  "name": "임시 계정과 긴급 계정",
  "aliases": [
    "Temporary Account",
    "Emergency Account"
  ],
  "tags": [
    "자동 만료",
    "단기 권한"
  ],
  "domains": [
    "security"
  ],
  "definition": "임시 계정은 예정된 단기 업무를 위해 두고 긴급 계정은 예상하지 못한 상황에서 신속한 업무 처리가 필요할 때 쓰도록 정한 계정입니다.",
  "summary": "두 계정 모두 사용 목적과 기간이 제한됩니다. 미리 계획한 업무인지 즉시 처리해야 할 상황인지에 따라 발급 과정과 사후 확인을 다르게 정할 수 있습니다.",
  "relations": [
    {
      "id": "security-account-lifecycle",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST SP 800-53 Rev. 5 · Security and Privacy Controls",
      "url": "https://nvlpubs.nist.gov/NISTpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
      "scope": "AC-2 논의의 임시 및 긴급 계정 구분과 AC-2(2)의 기간별 자동 비활성화 또는 제거",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "다음 달 하루 동안 예정된 외부 강사의 실습을 위해 계정을 만듭니다. 사용 기간이 짧으니 긴급 계정이 적절할까요?",
    "answer": "미리 계획하고 정상적으로 승인할 수 있는 업무이므로 임시 계정을 검토합니다. 긴급성은 기간의 길이만으로 정해지지 않습니다."
  }
}
---

전시회 안내 인력이 사흘 동안 방문 기록을 확인해야 합니다. 행사가 미리 정해졌으므로 일반 승인 절차에서 담당자와 업무 범위, 마지막 근무일을 확인하고 기간이 정해진 임시 계정을 둘 수 있습니다.

반면 예상하지 못한 서비스 중단으로 평소 담당자가 즉시 대응하기 어려운 상황이라면 별도의 긴급 계정 운영 절차가 필요할 수 있습니다. 사용을 허용할 상황과 책임자, 기록 검토와 사용 종료 확인을 미리 정합니다.

계정 이름에 임시라는 표시가 있다고 해서 접근이 저절로 끝나지는 않습니다. 용도별로 정한 기간 뒤에 자동으로 비활성화하거나 정리하고 실제 종료됐는지 확인합니다. 반복되는 정상 업무라면 정식 권한 절차가 더 적절할 수 있습니다.
