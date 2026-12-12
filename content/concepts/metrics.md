---
{
  "id": "metrics",
  "name": "메트릭",
  "aliases": [
    "Metric",
    "Metrics",
    "메트릭스",
    "측정 지표",
    "모니터링 지표"
  ],
  "tags": [
    "Prometheus",
    "카운터",
    "히스토그램",
    "시계열",
    "경보"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "메트릭은 요청 수나 응답 시간처럼 시스템의 상태나 동작을 수치로 나타낸 지표입니다.",
  "summary": "복습 저장이 느렸다는 제보가 오면 같은 시간대에 처리한 요청 중 기준 시간을 넘긴 비율을 계산할 수 있습니다. 어느 요청의 어느 단계가 느렸는지는 개별 기록과 함께 살펴봅니다.",
  "relations": [
    {
      "type": "related",
      "id": "http-message"
    },
    {
      "type": "compare",
      "id": "logs"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Prometheus · README",
      "url": "https://github.com/prometheus/prometheus",
      "checked": "2026-12-12",
      "scope": "Features 절의 지표 이름과 레이블 조합으로 구분하는 시계열 모델"
    },
    {
      "title": "Prometheus · Metric types",
      "url": "https://prometheus.io/docs/concepts/metric_types/",
      "checked": "2026-12-12",
      "scope": "Counter의 누적과 재시작, 고전적 히스토그램의 상한 포함 누적 구간과 총 관측 수"
    },
    {
      "title": "Prometheus · Metric and label naming",
      "url": "https://prometheus.io/docs/practices/naming/",
      "checked": "2026-12-12",
      "scope": "Labels 절의 레이블 조합과 시계열 개수 증가"
    },
    {
      "title": "Prometheus · Alerting rules",
      "url": "https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/",
      "checked": "2026-12-12",
      "scope": "경보 조건을 처음 충족한 때부터 for 기간을 채우기까지의 대기 상태"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "재시작 없이 같은 복습 저장 지표를 5분간 봤습니다. 전체 완료 누계는 200에서 300으로, 그중 0.5초 이하 누계는 170에서 265로 늘었습니다. 0.5초를 넘긴 요청은 몇 건이고 몇 퍼센트일까요?",
    "answer": "전체는 300−200으로 100건, 0.5초 이하는 265−170으로 95건 늘었습니다. 0.5초 초과는 100−95로 5건이며 100건 중 5건이므로 5%입니다."
  }
}
---

학습 앱 서버가 복습 저장 요청을 마칠 때마다 걸린 시간을 잽니다. Prometheus에서는 지표 이름과 서비스 이름 같은 표지인 레이블로 측정 대상을 구별합니다. 같은 대상의 값을 시간 순으로 기록한 것이 시계열입니다.

완료할 때마다 1씩 늘어나는 누적 수치를 카운터라고 합니다. 소요 시간을 구간별로 세는 히스토그램도 쓸 수 있습니다. Prometheus의 고전적 히스토그램에서 상한이 0.5초인 구간은 정확히 0.5초인 요청까지 누적해 셉니다.

같은 서버의 지표를 5분 간격으로 두 번 읽었습니다. 도중에 누계가 초기화되지 않았습니다. 전체 누계는 200에서 300으로 늘어 100건이 끝났고, 0.5초 이하 누계는 170에서 265로 늘어 95건이었습니다. 따라서 5건, 즉 5%가 0.5초를 넘겼습니다.

이 비율로 경보를 설정할 때도 조건을 살펴야 합니다. Prometheus에서 ‘느린 요청 비율이 4% 초과’라는 조건에 10분의 대기 시간(for)을 붙였다고 합시다. 한 번 5%가 나왔다가 다음 점검 때 3%로 떨어지면 경보가 발동하지 않습니다. 같은 대상에서 조건이 10분 동안 매번 참이어야 합니다.

이 수치로는 다섯 건 중 어디에서 시간이 걸렸는지 모릅니다. 요청마다 다른 번호를 레이블로 넣으면 시계열이 계속 늘어납니다. 개별 요청을 조사할 때는 같은 시간대의 로그를 찾아봅니다.
