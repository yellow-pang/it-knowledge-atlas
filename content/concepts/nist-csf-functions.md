---
{
  "id": "nist-csf-functions",
  "name": "NIST CSF의 여섯 기능",
  "aliases": [
    "Cybersecurity Framework Core",
    "사이버보안 프레임워크"
  ],
  "tags": [
    "거버넌스",
    "위험 관리"
  ],
  "domains": [
    "security"
  ],
  "definition": "NIST CSF 2.0은 사이버보안에서 달성하려는 결과를 거버넌스, 식별, 보호, 탐지, 대응, 복구의 여섯 기능으로 정리합니다.",
  "summary": "기능별로 현재 하고 있는 일을 놓아 보면 놓친 준비를 찾기 쉽습니다. 실제 업무에서는 여러 기능의 활동이 동시에 진행됩니다.",
  "relations": [
    {
      "id": "confidentiality",
      "type": "related"
    },
    {
      "id": "data-integrity",
      "type": "related"
    },
    {
      "id": "information-availability",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST CSWP 29 · Cybersecurity Framework 2.0",
      "url": "https://doi.org/10.6028/NIST.CSWP.29",
      "scope": "2장의 CSF 2.0 핵심 기능 여섯 가지와 동시에 고려해야 하는 이유",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "정상 운영 중에 복구 역할을 정하고 절차를 연습해도 될까요? 여섯 기능의 관계로 설명해 보세요.",
    "answer": "여러 기능을 함께 관리하므로 미리 준비할 수 있습니다. 책임을 정하는 거버넌스와 향후 복구에 필요한 준비는 현재의 보호 활동과 병행할 수 있습니다."
  }
}
---

학교가 온라인 신청 서비스를 운영합니다. 누가 위험을 받아들일지 정하는 일은 거버넌스에, 어떤 신청 자료와 시스템이 있는지 파악하는 일은 식별에 해당합니다. 담당자만 자료를 보도록 권한을 나누는 일은 보호입니다.

평소와 다른 자료 변경을 알아차리는 일은 탐지에, 확인된 문제의 영향을 줄이고 관계자에게 알리는 일은 대응에 속합니다. 이전 자료를 복원하고 실제로 다시 신청을 받을 수 있는지 확인하는 일은 복구에 해당합니다.

복구를 마지막 순서로만 취급하면 사고가 난 뒤에야 필요한 자료가 없음을 깨달을 수 있습니다. 운영 중에도 복구 절차를 연습하고 담당자가 바뀌면 권한을 검토합니다. 기능은 함께 관리할 결과를 구분하는 기준으로 씁니다.
