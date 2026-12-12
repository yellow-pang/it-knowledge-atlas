---
{
  "id": "high-availability",
  "name": "고가용성과 결함 허용",
  "aliases": [
    "High Availability",
    "HA",
    "Fault Tolerance",
    "결함 허용 시스템",
    "FTS"
  ],
  "tags": [
    "가용률",
    "장애 전환",
    "이중화",
    "단일 장애점"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "고가용성은 서비스를 이용할 수 있는 비율을 높게 유지하는 목표이고, 결함 허용은 일부 구성 요소가 실패해도 정해진 범위의 서비스를 계속 제공하는 능력입니다.",
  "summary": "한 달간의 중단 시간을 줄였는지와 서버 한 대가 고장 난 순간에도 제때 응답했는지는 다른 질문입니다. 중단 기록과 특정 장애를 가정한 시험을 함께 봐야 합니다.",
  "relations": [
    {
      "type": "related",
      "id": "availability-zone"
    },
    {
      "type": "related",
      "id": "load-balancing"
    },
    {
      "type": "related",
      "id": "quality-attribute"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "AWS Well-Architected · Availability",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/availability.html",
      "checked": "2026-12-12",
      "scope": "기간별 이용 가능 시간과 전체 시간의 비율, 계획된 중단을 계산에 포함하는 기준"
    },
    {
      "title": "AWS · Fault tolerance and fault isolation",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/availability-and-beyond-improving-resilience/fault-tolerance-and-fault-isolation.html",
      "checked": "2026-12-12",
      "scope": "하위 시스템 고장 중에도 요구 수준을 지키는 결함 허용의 정의와 예비 자원의 역할"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "계획 중단도 포함한 1만 분 중 서비스가 5분 멈췄습니다. 시간 기준 가용률과 99.9% 목표 달성 여부를 말해 보세요. 이 수치만으로 서버 한 대가 고장 날 때도 중단 없이 요청을 처리한다고 판단할 수 있을까요?",
    "answer": "9,995분을 10,000분으로 나누면 99.95%이므로 목표를 달성했습니다. 합계만으로는 어떤 고장에 어떻게 대응했는지 모르므로 한 대가 고장 났을 때의 처리 결과를 따로 확인해야 합니다."
  }
}
---

도서 대출 서비스가 30일 동안 총 20분 멈췄습니다. 점검 시간도 포함해 하루 24시간을 평가하면 전체 시간은 30 × 24 × 60으로 43,200분입니다.

서비스를 쓸 수 있었던 시간은 43,180분입니다. 이 값을 43,200분으로 나누고 100을 곱하면 시간 기준 가용률은 약 99.954%입니다. 목표가 99.9%라면 이 기간에는 목표를 넘었습니다.

이번에는 ‘앱 서버 한 대가 멈춰도 대출 요청에 2초 안에 올바로 답한다’는 결함 허용 조건을 세웁니다. 한 대를 빼고 남은 서버가 모든 요청을 처리할 수 있는지, 중간에 처리하던 대출이 누락되거나 두 번 기록되지 않는지 확인합니다.

한 대가 고장 났을 때 예비 서버로 넘어가느라 1분간 대출이 중단되어도 월간 가용률은 목표를 넘을 수 있습니다. 중단 직후에 들어온 요청은 복구까지 1분 가까이 기다려야 합니다. 이 요청은 2초 안에 처리할 수 없으므로 결함 허용 조건을 충족하지 못합니다.

앱 서버를 두 대 두더라도 둘이 공유하는 저장소 한 곳이 고장 나면 둘 다 멈출 수 있습니다. 이런 단일 장애점을 찾아 어떤 고장까지 감당할지와 그때 지켜야 할 서비스 수준을 함께 명시합니다.
