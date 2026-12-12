---
{
  "id": "service-level-objective",
  "name": "서비스 수준 목표와 오류 예산",
  "aliases": [
    "SLO",
    "Service Level Objective",
    "오류 예산",
    "Error Budget"
  ],
  "tags": [
    "허용 실패율",
    "측정 기간",
    "서비스 품질"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "서비스 수준 목표는 정해진 기간에 서비스 수준 지표가 도달해야 할 기준입니다. 그 기준을 지키면서 허용되는 실패의 몫을 오류 예산이라고 합니다.",
  "summary": "성공률을 99.9% 이상으로 정하면 전체 요청의 0.1%까지 실패해도 목표에 도달합니다. 요청 수를 기준으로 계산했다면 실패 횟수를 곧바로 중단 시간으로 바꿀 수 없습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "service-level-indicator"
    },
    {
      "type": "related",
      "id": "quality-attribute-scenario"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google SRE Workbook · Implementing SLOs",
      "url": "https://sre.google/workbook/implementing-slos/",
      "checked": "2026-12-12",
      "scope": "Reliability Targets and Error Budgets에서 전체 요청 대비 좋은 요청의 비율과 허용 가능한 실패 수 계산"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 달의 유효 요청 40,000건 중 99.95% 이상이 성공해야 합니다. 실패는 최대 몇 건까지 가능하고, 실제로 21건이 실패했다면 목표를 지켰을까요? 이 정보로 서비스 중단 시간을 알 수 있을까요?",
    "answer": "허용 실패율 0.05%를 40,000건에 곱하면 20건입니다. 한 건 초과했으므로 목표에 미달합니다. 요청이 몰린 시점과 실패 지속 시간을 몰라 중단 시간은 알 수 없습니다."
  }
}
---

한 주 동안 유효한 결제 요청의 99.9% 이상에 정상적인 결과를 돌려주기로 했습니다. 정상적인 결과에는 잔액 부족처럼 규칙에 따라 거절한 결과도 넣고, 시스템 오류와 시간 초과는 실패로 셉니다.

한 주가 끝나고 총 50,000건을 받았습니다. 실패를 허용하는 비율은 100%에서 99.9%를 뺀 0.1%입니다. 오류 예산은 50,000×0.001로 50건입니다.

장애 두 번으로 각각 30건과 20건이 실패하고 다른 실패가 없었다면 성공률은 정확히 99.9%입니다. 목표는 지켰지만 오류 예산은 전부 사용했습니다.

실패가 500건인 주라도 총 요청이 100만 건이면 실패율이 0.05%라 같은 기준을 지킵니다. 기간 도중 총 요청 수를 추정해 남은 예산을 계산할 때는 실제 요청 수에 따라 값이 달라진다는 점도 밝혀야 합니다.
