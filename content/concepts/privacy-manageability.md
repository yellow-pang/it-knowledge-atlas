---
{
  "id": "privacy-manageability",
  "name": "개인정보의 세부 관리 가능성",
  "aliases": [
    "Privacy Manageability",
    "개인정보 관리 가능성"
  ],
  "tags": [
    "정정과 삭제",
    "선택적 공개"
  ],
  "domains": [
    "security"
  ],
  "definition": "개인정보 관리 가능성은 적절한 권한을 가진 주체가 필요한 범위에서 개인정보를 변경하거나 삭제하고 공개할 항목을 선택할 수 있는 능력입니다.",
  "summary": "자료를 한 덩어리로만 다루면 일부만 고치거나 감출 수 없습니다. 실제로 관리해야 할 항목과 그 변경이 미치는 범위에 맞춰 기능을 설계합니다.",
  "relations": [
    {
      "id": "privacy-predictability",
      "type": "prerequisite"
    },
    {
      "id": "authorization",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NISTIR 8062 · An Introduction to Privacy Engineering and Risk Management",
      "url": "https://nvlpubs.nist.gov/nistpubs/ir/2017/NIST.IR.8062.pdf",
      "scope": "3.1.1.2절의 개인정보 항목별 변경과 삭제 및 선택적 공개를 지원하는 능력",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "소속 변경을 요청했는데 계정 전체를 새로 만들어야 한다고 합니다. 어떤 관리 능력이 부족할까요?",
    "answer": "계정과 무관한 기록을 유지하면서 소속 항목만 정정하는 능력이 부족합니다. 변경이 사용되는 화면과 자료에도 반영되는지 확인해야 합니다."
  }
}
---

강연자 소개에는 소속과 약력, 행사 당일 연락처가 함께 들어 있습니다. 참가자용 페이지에는 소속과 약력만 공개해야 하는데 세 항목을 하나의 긴 설명란에 담아 두면 연락처만 따로 관리하기 어렵습니다.

연락처를 별도 항목으로 나누고 운영 담당자만 볼 수 있게 하면 공개 소개를 유지하면서 연락처를 수정하거나 정리할 수 있습니다. 소개를 복사한 다른 화면이나 검색 자료에도 변경이 반영되는지 확인합니다.

기능을 세분화해도 아무에게나 삭제를 허용하면 자료를 보호하기 어렵습니다. 항목별로 누가 무엇을 바꿀 수 있는지와 과거 기록을 유지해야 하는 범위를 함께 정합니다. 관리 가능성은 세부 작업과 적절한 권한이 함께 있어야 의미가 있습니다.
