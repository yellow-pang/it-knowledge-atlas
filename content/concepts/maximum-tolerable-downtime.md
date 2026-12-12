---
{
  "id": "maximum-tolerable-downtime",
  "name": "최대 허용 중단 시간",
  "aliases": [
    "MTD",
    "Maximum Tolerable Downtime"
  ],
  "tags": [
    "업무 중단",
    "복구 시간 배분"
  ],
  "domains": [
    "security"
  ],
  "definition": "최대 허용 중단 시간은 핵심 업무의 중단으로 인한 손실이나 영향을 조직이 받아들일 수 있는 시간의 한계입니다.",
  "summary": "업무 중단 한도 안에는 시스템을 복구하는 시간 외에 자료를 맞추고 밀린 일을 처리하는 시간도 들어갈 수 있습니다. 업무 재개까지의 순서를 그려 봅니다.",
  "relations": [
    {
      "id": "business-impact-analysis",
      "type": "prerequisite"
    },
    {
      "id": "recovery-objectives",
      "type": "compare"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST SP 800-34 Rev. 1 · Contingency Planning Guide for Federal Information Systems",
      "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf",
      "scope": "3.2절과 부록 B의 MTD 및 RTO 차이와 복구 후 업무 처리에 필요한 시간 고려",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "최대 허용 중단 시간은 5시간입니다. 시스템 복구 4시간 뒤 반드시 2시간의 대조가 필요하면 업무 목표를 지킬 수 있을까요?",
    "answer": "순차 처리에 모두 6시간이 필요해 1시간 초과합니다. 기술 복구나 대조 시간을 줄이거나 병행할 수 있는 단계를 찾아야 합니다."
  }
}
---

오전 8시에 물류 접수가 중단됐습니다. 회사는 정오까지 접수와 밀린 자료 정리가 끝나야 오후 배송을 지킬 수 있다고 판단했습니다. 이 사례에서 업무에 허용된 중단 시간은 4시간입니다.

서버를 복원한 뒤 종이로 접수한 자료를 입력하고 대조하는 데 1시간이 필요합니다. 두 작업을 순서대로 해야 한다면 기술적 복구에는 길어도 3시간만 쓸 수 있습니다. 지연에 대비한 여유를 두려면 더 짧은 목표를 잡습니다.

수작업과 시스템 복원을 동시에 진행할 수 있다면 단순히 두 시간을 더하면 실제보다 길게 잡힐 수 있습니다. 어떤 단계가 반드시 앞 작업의 완료를 기다리는지 표시해야 목표가 현실적인지 평가할 수 있습니다.
