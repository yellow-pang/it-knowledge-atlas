---
{
  "id": "security-change-impact",
  "name": "변경 전 보안 영향 분석",
  "aliases": [
    "Security Impact Analysis",
    "Privacy Impact of Change"
  ],
  "tags": [
    "변경 검토",
    "자료 흐름"
  ],
  "domains": [
    "security"
  ],
  "definition": "변경 전 보안 영향 분석은 시스템을 고치기 전에 변경이 기존 보호 기능과 개인정보 처리 방식에 미칠 결과를 살피는 활동입니다.",
  "summary": "작아 보이는 기능도 자료를 보는 사람과 저장 위치, 유지 기간을 바꿀 수 있습니다. 변경 전후의 자료 흐름을 따라가며 보호 조건이 계속 지켜지는지 봅니다.",
  "relations": [
    {
      "id": "security-baseline-configuration",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST SP 800-53 Rev. 5 · Security and Privacy Controls",
      "url": "https://nvlpubs.nist.gov/NISTpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
      "scope": "CM-4의 시스템 변경 적용 전 보안과 개인정보 영향 분석 및 별도 환경에서의 확인",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "새 통계 대시보드가 기존 자료를 다른 부서에도 보여 줍니다. 계산식이 이전과 같다는 확인만으로 충분할까요?",
    "answer": "열람 대상이 넓어졌으므로 보이는 자료의 세부 수준과 접근 범위가 달라졌는지 분석해야 합니다. 이전 계산식의 정확성만으로는 이 영향을 알 수 없습니다."
  }
}
---

고객 상담 화면에 문의 목록을 파일로 받는 버튼을 추가합니다. 화면에서는 담당 고객만 보이고 일정 시간이 지나면 다시 로그인해야 합니다. 파일로 저장한 자료는 화면을 닫은 뒤에도 계속 남을 수 있습니다.

설계 검토에서는 내보내는 항목이 무엇인지, 담당 범위 밖의 자료가 섞이지 않는지, 파일이 어디에 남는지 확인합니다. 시험 자료로 화면과 파일의 대상 범위를 비교하고 저장 뒤에도 필요한 보호 방법을 정합니다.

버튼 하나가 추가됐다는 변경량만 보면 검토가 가볍게 끝날 수 있습니다. 반대로 중요한 자료 흐름이 달라지지 않는 변경까지 같은 깊이로 검토할 필요는 없습니다. 예상 영향과 확인 근거를 적어 다음 변경 때 판단을 이어갑니다.
