---
{
  "id": "contingency-exercises",
  "name": "비상계획의 토의 훈련과 기능 훈련",
  "aliases": [
    "Tabletop Exercise",
    "Functional Exercise"
  ],
  "tags": [
    "모의 훈련",
    "운영 준비"
  ],
  "domains": [
    "security"
  ],
  "definition": "토의 훈련은 상황을 가정해 참여자가 판단과 역할을 설명하고 기능 훈련은 모의 환경에서 정해 둔 업무를 직접 수행하며 준비 상태를 확인합니다.",
  "summary": "누가 무엇을 결정할지 불분명하면 먼저 시나리오를 토의합니다. 절차대로 했을 때 장비와 자료가 실제로 동작하는지는 실행 결과로 확인합니다.",
  "relations": [
    {
      "id": "business-impact-analysis",
      "type": "prerequisite"
    },
    {
      "id": "incident-recovery-verification",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST SP 800-34 Rev. 1 · Contingency Planning Guide for Federal Information Systems",
      "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf",
      "scope": "3.5절의 토의 중심 훈련과 모의 운영 환경에서 실제 역할을 수행하는 기능 훈련",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "연락 절차는 명확한데 교대 인력이 대체 장비를 30분 안에 준비할 수 있는지 모릅니다. 어떤 훈련이 더 직접적인 근거를 줄까요?",
    "answer": "모의 환경에서 실제 교대 인력이 장비를 준비하는 기능 훈련으로 소요 시간과 실패 지점을 측정합니다."
  }
}
---

전산실을 한동안 쓰지 못하는 상황을 가정합니다. 진행자가 대체 근무를 결정할 사람과 고객에게 상황을 알릴 시점을 묻습니다. 두 부서가 모두 다른 팀이 연락할 것으로 알았다면 토의만으로도 역할의 빈 곳을 찾은 셈입니다.

다음에는 시험 환경에서 당직자들이 연락망을 가동하고 대체 장비를 준비해 표본 자료를 복원합니다. 절차에 적힌 장비가 현재 형식과 맞지 않거나 인계 시간이 예상보다 길다는 사실은 이렇게 수행해 봐야 드러날 수 있습니다.

토의에서 모두 올바르게 대답했다고 해서 실제 복원 시간이 입증되지는 않습니다. 기능 훈련도 시험한 범위에 한해 근거가 됩니다. 발견한 문제와 수정 책임자를 정하고 같은 조건에서 다시 확인할 항목을 정리합니다.
