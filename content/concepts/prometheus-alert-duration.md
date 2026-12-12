---
{
  "id": "prometheus-alert-duration",
  "name": "Prometheus 경보 지속 조건",
  "aliases": [
    "Alerting Rules",
    "Pending",
    "Firing"
  ],
  "tags": [
    "경보 평가",
    "지속 시간"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Prometheus 경보 규칙의 for는 동일한 레이블 집합에서 조건이 지정한 기간 동안 이어져야 경보를 발령하도록 정하는 설정입니다.",
  "summary": "순간적으로 튄 값과 계속되는 문제를 구분할 수 있습니다. 조건을 처음 관측한 시각과 실제 발령된 시각을 구별합니다.",
  "relations": [
    {
      "id": "metrics",
      "type": "prerequisite"
    },
    {
      "id": "promql-rate",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Prometheus · Alerting rules",
      "url": "https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/",
      "scope": "for 절과 레이블 집합별 pending 상태 및 firing으로 넘어가는 평가 시점",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 경보 규칙에서 A 서버가 2분, 직후 B 서버가 1분 동안 기준을 넘었습니다. 3분 조건이 충족될까요?",
    "answer": "서버별로 다른 레이블 집합이라면 시간을 합치지 않습니다. 어느 한쪽도 3분간 연속 조건을 충족하지 않았습니다."
  }
}
---

매분 평가하는 규칙이 주문 서버의 처리 지연을 확인합니다. 오전 10시에 처음 조건을 만족했고 for를 3분으로 정했습니다. 이때 해당 서버의 경보는 대기 상태에 들어갑니다.

10시 1분과 2분에도 같은 서버의 결과가 계속 나오면 대기를 유지합니다. 10시 3분 평가에서도 조건이 성립해야 처음 관측한 뒤 3분이 채워져 발령 상태로 넘어갑니다. 2분에 조건이 해소됐다면 이전 대기는 끊깁니다.

서버별 레이블이 다르면 각 경보의 시간도 따로 흐릅니다. 값이 계속 바뀌는 항목을 식별 레이블에 넣으면 매번 새 경보처럼 보일 수 있습니다. 발령 이후 실제 메시지를 보내는 시각은 별도의 알림 처리에도 영향을 받습니다.
