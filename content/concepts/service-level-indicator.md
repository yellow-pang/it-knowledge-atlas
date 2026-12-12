---
{
  "id": "service-level-indicator",
  "name": "서비스 수준 지표",
  "aliases": [
    "SLI",
    "Service Level Indicator",
    "서비스수준지표"
  ],
  "tags": [
    "응답 지연",
    "성공률",
    "측정 구간"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "서비스 수준 지표는 이용자가 경험하는 서비스 품질의 한 측면을 수치로 나타내기 위해 측정 방법까지 정한 값입니다.",
  "summary": "주문을 빨리 처리하는지 보려면 언제부터 언제까지 잴지, 무엇을 성공으로 볼지 정합니다. 빠르게 실패한 요청을 성공에 넣으면 실제 경험을 잘못 해석하게 됩니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "metrics"
    },
    {
      "type": "related",
      "id": "high-availability"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Google SRE · Service Level Objectives",
      "url": "https://sre.google/sre-book/service-level-objectives/",
      "checked": "2026-12-12",
      "scope": "Indicators, Objectives, Agreements 절에서 측정값과 목표, 약속의 구분"
    },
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
    "question": "정상 형식의 주문 요청 1,000건 중 성공한 요청은 970건이고, 그중 20건은 2초가 넘었습니다. 실패는 모두 2초 안에 끝났습니다. 전체 정상 형식 요청 중 2초 이내 성공 비율과 시간만 따진 2초 이내 응답 비율은 각각 얼마인가요?",
    "answer": "2초 이내 성공한 요청은 970−20으로 950건이므로 95%입니다. 빠른 실패 30건까지 포함해 시간만 보면 980건으로 98%입니다."
  }
}
---

온라인 서점에서 주문을 누른 뒤 확인 화면이 늦게 뜬다는 문의가 늘었습니다. 서버가 얼마나 바쁜지만 측정하면 이용자가 주문 결과를 받았는지 알기 어렵습니다.

한 시간 동안 주문 접수 지점이 받은 유효한 요청을 모두 셉니다. 그중 접수부터 2초 안에 주문 번호를 돌려준 요청의 비율을 지표로 정합니다. 형식이 잘못된 요청은 별도 집계하고 시간 초과는 분모에 남깁니다.

유효한 요청 500건 중 470건이 2초 안에 성공했습니다. 20건은 늦게 성공했고 10건은 오류가 났습니다. 지표는 470÷500으로 94%입니다. 성공 여부만 세면 490÷500으로 98%가 됩니다.

이 지표에는 이용자의 기기에서 접수 지점까지 가는 시간과 화면을 그리는 시간이 빠져 있습니다. 지표가 좋은데도 문의가 계속되면 기기에서 버튼을 누른 때부터 결과를 본 때까지도 확인합니다.
