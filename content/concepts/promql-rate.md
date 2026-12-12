---
{
  "id": "promql-rate",
  "name": "PromQL로 초당 요청 수 읽기",
  "aliases": [
    "PromQL",
    "Prometheus rate",
    "프로메테우스",
    "초당 요청 수",
    "Requests Per Second"
  ],
  "tags": [
    "카운터 초기화",
    "평균 증가율",
    "시계열 합산"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Prometheus의 질의 언어 PromQL에서 rate 함수는 일정 구간 동안 누적 수치가 초당 평균 얼마나 늘어났는지 추정합니다.",
  "summary": "서버마다 요청 수를 누적한다면 각 서버의 증가율을 먼저 구하고 더합니다. 누계부터 더하면 한 서버가 재시작해 값이 작아진 사실이 다른 서버의 증가에 가려질 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "metrics"
    },
    {
      "type": "related",
      "id": "horizontal-autoscaling"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Prometheus · Query functions",
      "url": "https://prometheus.io/docs/prometheus/latest/querying/functions/",
      "checked": "2026-12-12",
      "scope": "rate()의 초당 평균, 재시작에 따른 카운터 감소 보정과 구간 양끝 추정, 합산 순서"
    },
    {
      "title": "Prometheus · Operators",
      "url": "https://prometheus.io/docs/prometheus/latest/querying/operators/",
      "checked": "2026-12-12",
      "scope": "Aggregation operators의 sum을 사용한 시계열 값 합산"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "지난 5분 동안 두 서버의 요청 카운터에 각각 rate를 적용한 결과가 4와 6입니다. 같은 요청을 두 서버가 중복 집계하지 않습니다. 전체 요청량의 단위와 합계를 말하고 원래 누계부터 더하면 한 서버의 재시작을 놓칠 수 있는 이유를 설명해 보세요.",
    "answer": "초당 평균 4건과 6건을 합해 초당 10건입니다. 재시작한 서버에서 누계가 작아져도 다른 서버 누계가 그보다 많이 늘면 합계는 계속 커집니다. 각 시계열에 먼저 rate를 적용해야 개별 감소를 살필 수 있습니다."
  }
}
---

검색 서버 A가 시작한 뒤 처리한 누적 요청은 10만 건, 방금 켠 B는 500건입니다. 이 값만 보고 A가 지금 더 바쁘다고 할 수는 없습니다. 어느 기간에 얼마나 늘었는지 봐야 합니다.

요청이 끝날 때마다 1씩 커지는 카운터를 requests_total로 기록한다고 합시다. 두 서버를 구분하는 레이블이 있습니다. PromQL 식 rate(requests_total[5m])은 각 시계열에서 지난 5분 동안의 초당 평균 증가량을 추정합니다.

A에서 2, B에서 8이 나왔다면 해당 구간에는 B가 초당 더 많은 요청을 마쳤습니다. 두 서버가 서로 다른 요청을 나눠 맡고 이 지표에 두 시계열만 있다면 sum(rate(requests_total[5m]))의 결과는 초당 10건입니다.

누계부터 합치면 어떤 문제가 있을까요? A의 누계가 재시작으로 100에서 5로 줄고 B가 200에서 320으로 늘면 합계는 300에서 325로 늘어납니다. 합계에는 A에서 일어난 감소가 보이지 않습니다.

rate는 관측된 카운터 감소를 보정하며 측정 시각과 구간 양끝의 차이도 추정에 반영합니다. 그래서 각 서버에 먼저 적용한 뒤 합산합니다. 이 값은 선택한 기간의 평균이며 특정 1초에 정확히 그만큼 들어왔다는 뜻은 아닙니다.
