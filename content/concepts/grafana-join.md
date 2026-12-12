---
{
  "id": "grafana-join",
  "name": "Grafana에서 지표 표 합치기",
  "aliases": [
    "Grafana Join by field",
    "그라파나",
    "Grafana Transformations",
    "필드로 결합"
  ],
  "tags": [
    "시계열",
    "대시보드",
    "내부 조인",
    "외부 조인",
    "누락값"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Grafana의 Join by field는 여러 조회 결과에서 공통 열의 값이 같은 행을 찾아 한 표에 나란히 보여 주는 변환입니다.",
  "summary": "요청 수와 응답 시간을 한 표에 놓으려면 두 지표가 어느 시각을 공통으로 갖는지 봅니다. 측정이 빠진 시간까지 찾으려면 한쪽에만 있는 시각도 남겨 둡니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "metrics"
    },
    {
      "type": "related",
      "id": "sql-join"
    },
    {
      "type": "related",
      "id": "sql-null"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Grafana · Transform data",
      "url": "https://grafana.com/docs/grafana/latest/visualizations/panels-visualizations/query-transform-data/transform-data/",
      "checked": "2026-12-12",
      "scope": "Join by field 절의 시각을 기준으로 한 Inner join과 Outer join의 결과 차이"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 날짜의 분 단위 시각을 기준으로 Grafana에서 표를 합칩니다. A에는 10시 1분과 2분, B에는 10시 2분과 3분이 한 행씩 있습니다. 내부 조인과 양쪽을 모두 보존하는 외부 조인의 결과는 각각 몇 행인가요? 1분의 B 값을 0이라고 읽어도 될까요?",
    "answer": "공통 시각은 2분뿐이라 내부 조인은 1행입니다. 양쪽 시각을 모두 남기면 1분·2분·3분의 3행입니다. 1분의 B는 값이 없으므로 0으로 측정됐다고 단정할 수 없습니다."
  }
}
---

서비스 현황판에 1분마다 측정한 요청 수와 응답 시간을 나란히 놓고 싶습니다. Grafana의 한 패널에서 두 자료를 따로 조회했습니다. 요청 수는 9시 정각과 1분, 2분에 있지만 응답 시간은 정각과 2분에만 있습니다.

두 표 모두 시각마다 최대 한 행이고 같은 기준으로 분을 기록했다고 합시다. Join by field 변환에서 시각 열을 지정하면 행 번호가 달라도 같은 시각을 찾아 가로로 붙일 수 있습니다.

내부 조인으로 합치면 양쪽에 자료가 있는 정각과 2분만 남습니다. 각 시각의 요청 수와 응답 시간을 바로 비교하기 좋지만 1분에 측정이 빠졌다는 사실은 표에서 알아보기 어렵습니다.

양쪽의 시각을 모두 보존하는 외부 조인을 쓰면 1분도 남습니다. 그 행에는 요청 수가 있으나 응답 시간은 비어 있습니다. 이를 0밀리초로 채우면 자료가 없던 때를 가장 빨랐던 때로 오해할 수 있습니다.

둘 다 1분 간격으로 기록하더라도 한쪽이 매분 0초, 다른 쪽이 5초에 측정했다면 원래 시각이 일치하지 않습니다. 비슷한 시각을 자동으로 짝지어 줄 것으로 기대하기 전에 어떤 시간 단위로 집계할지 정합니다.
