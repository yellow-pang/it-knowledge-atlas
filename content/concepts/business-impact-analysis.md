---
{
  "id": "business-impact-analysis",
  "name": "업무 영향 분석",
  "aliases": [
    "BIA",
    "Business Impact Analysis"
  ],
  "tags": [
    "업무 연속성",
    "자원 의존성"
  ],
  "domains": [
    "security"
  ],
  "definition": "업무 영향 분석은 특정 업무가 멈추면 시간이 지나며 어떤 피해가 생기는지 살피고 업무를 재개하는 데 필요한 자원과 복구 순서를 정하는 활동입니다.",
  "summary": "먼저 중단된 업무에서 출발해 지원 시스템과 사람, 자료를 찾습니다. 실제로 어떤 기능이 먼저 돌아와야 뒤의 업무를 수행할 수 있는지 확인합니다.",
  "relations": [
    {
      "id": "security-asset-priority",
      "type": "prerequisite"
    },
    {
      "id": "recovery-objectives",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST SP 800-34 Rev. 1 · Contingency Planning Guide for Federal Information Systems",
      "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf",
      "scope": "3.2절과 부록 B의 핵심 업무 식별, 자원 요구사항 및 시스템 복구 우선순위 결정",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "여러 팀이 공유하는 인쇄 대기열이 목록에서 빠졌습니다. 시스템별 복구 시간만 정하면 왜 부족할까요?",
    "answer": "공통 자원이 돌아오지 않으면 개별 시스템이 복구돼도 여러 업무가 함께 멈출 수 있습니다. 업무가 실제로 끝나기까지 필요한 의존 자원을 확인해야 합니다."
  }
}
---

택배 회사에서 분류표 출력과 월간 실적 보고가 함께 멈췄습니다. 두 화면 모두 같은 시간에 중단됐지만 분류표가 없으면 곧 출발해야 할 차량이 대기합니다. 월간 보고는 마감까지 며칠 여유가 있을 수 있습니다.

분류표를 다시 만들려면 주문 자료와 주소 처리 기능, 인쇄 장비를 함께 사용할 수 있어야 합니다. 지원 자원을 연결해 보면 화면부터 복원해도 주문 자료를 읽지 못하는 동안에는 업무가 재개되지 않는다는 점이 보입니다.

업무별 피해는 중단 시간에 정비례하지 않을 수 있습니다. 차량 출발 시각이나 결산 마감을 넘긴 순간 영향이 커질 수 있습니다. 대체 절차로 처리할 수 있는 물량과 버틸 수 있는 시간도 함께 조사합니다.
