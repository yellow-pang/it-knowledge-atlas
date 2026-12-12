---
{
  "id": "prometheus-histogram-quantile",
  "name": "히스토그램에서 응답 시간 분위수 추정하기",
  "aliases": [
    "histogram_quantile",
    "히스토그램 분위수",
    "Histogram Quantile"
  ],
  "tags": [
    "백분위수",
    "선형 보간",
    "p95"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Prometheus의 고전적 히스토그램에서 분위수는 정해진 비율의 관측값이 들어오는 경계를 누적 구간별 건수로 추정한 값입니다.",
  "summary": "구간별 건수만으로는 각 요청의 시간이 정확히 어디에 몰렸는지 모릅니다. 목표 순위가 들어 있는 구간을 고른 뒤 그 구간 안에 관측값이 고르게 퍼졌다고 보고 위치를 계산합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "metrics"
    },
    {
      "type": "related",
      "id": "promql-rate"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Prometheus · histogram_quantile",
      "url": "https://prometheus.io/docs/prometheus/latest/querying/functions/#histogram_quantile",
      "checked": "2026-12-12",
      "scope": "고전적 히스토그램의 누적 버킷, 선형 보간과 최상위 구간 처리"
    },
    {
      "title": "Prometheus · Histograms and summaries",
      "url": "https://prometheus.io/docs/practices/histograms/",
      "checked": "2026-12-12",
      "scope": "분위수의 의미와 관측값이 몰린 위치에 따른 추정 오차"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "완전한 고전적 히스토그램에서 총 100건 중 0.2초 이하가 80건, 바로 다음 상한인 0.4초 이하가 100건입니다. 두 경계 사이에서 선형으로 추정한 90백분위 응답 시간은 얼마인가요? 같은 건수만 보고 정확한 90번째 응답 시간을 알 수 있을까요?",
    "answer": "구간 안 20건 중 10번째라 구간의 절반 지점입니다. 0.2초에 구간 너비 0.2초의 절반을 더한 0.3초로 추정합니다. 실제 값들이 구간 안에서 어디에 몰렸는지는 알 수 없습니다."
  }
}
---

예약 서버의 응답 시간을 짧은 순서대로 정렬했다고 상상합니다. 100건 중 95건이 어느 시간 안에 끝났는지 알아보려고 합니다. 이번 자료에는 개별 시간 대신 구간 상한별 누적 건수만 남아 있습니다.

Prometheus의 고전적 히스토그램에서 0.1초 이하가 80건이고 그다음 상한인 0.5초 이하가 100건입니다. 두 상한 사이에 들어간 건수는 100에서 80을 뺀 20건입니다.

95번째는 앞의 80건을 지나 이 구간 안에서 15번째에 해당합니다. histogram_quantile이 이 구간 안에서 고르게 퍼졌다고 가정하면 너비 0.4초의 15/20만큼 이동합니다. 0.1초에 0.3초를 더한 0.4초가 추정값입니다.

실제로는 이 20건이 모두 0.15초 부근이었을 수도 있습니다. 예를 들어 0.3초 안에 끝나는 비율을 직접 확인해야 한다면 0.3초를 구간 상한에 포함해 그 누적 건수를 따로 보는 방법이 있습니다.
