---
{
  "id": "security-baseline-configuration",
  "name": "운영 환경의 보안 구성 기준선",
  "aliases": [
    "Baseline Configuration",
    "보안 설정 기준선"
  ],
  "tags": [
    "승인 구성",
    "설정 비교"
  ],
  "domains": [
    "security"
  ],
  "definition": "보안 구성 기준선은 운영 환경이 갖춰야 할 보호 설정과 시스템 구성을 검토하고 승인해 실제 환경과 비교할 수 있도록 남긴 기준입니다.",
  "summary": "정상으로 합의한 상태가 있어야 여러 서버의 설정이 다를 때 어떤 차이가 문제인지 판단할 수 있습니다. 적용할 환경과 기준 버전을 함께 식별합니다.",
  "relations": [
    {
      "id": "security-asset-priority",
      "type": "prerequisite"
    },
    {
      "id": "security-policy-exception",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST SP 800-53 Rev. 5 · Security and Privacy Controls",
      "url": "https://nvlpubs.nist.gov/NISTpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
      "scope": "CM-2의 시스템 기준 구성 문서화와 검토·갱신 조건 및 환경별 기준 관리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "시험 서버와 운영 서버의 보호 설정이 다릅니다. 어느 한쪽이 잘못됐다고 단정하기 전에 무엇을 볼까요?",
    "answer": "각 환경의 목적과 적용되는 승인 기준을 확인합니다. 환경에 따라 필요한 보호 수준이나 허용된 시험 설정이 다를 수 있습니다."
  }
}
---

같은 결제 서비스를 운영하는 두 서버에서 업무 기록을 보관하는 위치가 다릅니다. 한 서버는 중앙 기록 시스템에 전달하고 다른 서버는 자기 디스크에만 남깁니다. 어떤 쪽을 고쳐야 하는지는 두 서버만 비교해서 정하기 어렵습니다.

운영 환경의 승인 기준에 기록 대상과 전달 위치, 사용하는 구성 버전을 적어 두면 현재 상태와 대조할 수 있습니다. 점검 중에만 별도 설정을 쓰기로 승인했다면 적용 대상과 유효 기간도 함께 확인합니다.

구성 기준 자체도 소프트웨어와 업무가 바뀔 때 검토해야 합니다. 표준이 바뀌었는데 비교 기준을 그대로 두면 정상적인 새 설정까지 오류로 보고합니다. 그렇다고 현장 상태를 검토 없이 복사해 기준을 바꾸면 우연한 변경이 표준으로 굳어집니다.
