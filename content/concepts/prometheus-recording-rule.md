---
{
  "id": "prometheus-recording-rule",
  "name": "Prometheus 기록 규칙",
  "aliases": [
    "Recording Rule",
    "레코딩 룰",
    "기록 규칙"
  ],
  "tags": [
    "PromQL",
    "미리 계산",
    "평가 주기"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Prometheus 기록 규칙은 자주 쓰는 조회식을 정해진 간격으로 계산하고 그 결과를 새 시계열로 저장하는 설정입니다.",
  "summary": "여러 화면이 같은 계산을 반복하면 규칙으로 미리 계산한 값을 함께 읽을 수 있습니다. 계산이 얼마나 자주 이뤄지는지와 결과에 어떤 구분이 남는지 먼저 정해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "promql-rate"
    },
    {
      "type": "related",
      "id": "prometheus-cardinality"
    },
    {
      "type": "related",
      "id": "materialized-view"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Prometheus · Defining recording rules",
      "url": "https://prometheus.io/docs/prometheus/latest/configuration/recording_rules/",
      "checked": "2026-12-12",
      "scope": "기록 규칙의 정기 평가, 결과 시계열과 레이블, 반복 조회 비용의 절약"
    },
    {
      "title": "Prometheus · Aggregation operators",
      "url": "https://prometheus.io/docs/prometheus/latest/querying/operators/#aggregation-operators",
      "checked": "2026-12-12",
      "scope": "by 절에 지정한 레이블 기준의 집계와 나머지 레이블 제거"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "지점과 서버별 원본 처리율을 지점별 합계로만 저장하는 규칙이 10시 0분부터 1분마다 정시에 평가되고 즉시 기록됩니다. 10시 0분 40초에 기록 결과만 읽으면 가장 최근 값은 언제 것이며 서버별 처리율을 복원할 수 있나요?",
    "answer": "가장 최근 결과는 10시 0분 평가분입니다. 여러 서버 값을 지점별로 합치면서 서버별 정보가 사라졌으므로 개별 처리율은 원본 시계열에서 확인해야 합니다."
  },
  "comparisonTable": {
    "caption": "현황판 세 가지 시간의 의미",
    "columns": [
      "시간",
      "역할"
    ],
    "rows": [
      [
        "5분",
        "처리율 계산 범위"
      ],
      [
        "30초",
        "기록 규칙 평가 간격"
      ],
      [
        "5초",
        "화면 새로고침 간격"
      ]
    ]
  }
}
---

세 팀이 같은 검색 서비스의 현황판을 봅니다. 화면을 새로 열 때마다 수십 대 서버의 최근 5분간 초당 처리 건수를 구해 서비스별로 더합니다. 팀이 달라도 계산식은 같습니다.

Prometheus 기록 규칙에 이 식을 등록해 30초마다 평가하고 결과를 새 이름의 시계열로 저장합니다. 각 현황판에서는 이미 계산한 서비스별 수치를 조회할 수 있습니다.

최근 5분은 각 처리율을 구할 때 살피는 시간 범위입니다. 30초는 새 값을 만드는 주기입니다. 화면을 5초마다 새로 열어도 그 사이에 평가가 없다면 같은 시각의 기록을 다시 보게 됩니다.

한 서버만 느린 이유를 찾으려면 서비스 단위로 합친 값만으로는 부족합니다. 필요한 구분을 지나치게 많이 남기면 새로 저장할 시계열도 많아집니다. 자주 반복하는 질문과 가끔 조사하는 질문을 나눠 규칙을 정합니다.
