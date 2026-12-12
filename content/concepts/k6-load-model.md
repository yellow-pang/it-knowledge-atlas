---
{
  "id": "k6-load-model",
  "name": "k6의 개방형·폐쇄형 부하 모델",
  "aliases": [
    "Open Model",
    "Closed Model",
    "부하 테스트 모델"
  ],
  "tags": [
    "Grafana k6",
    "가상 사용자",
    "도착률",
    "dropped_iterations"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "부하 모델은 성능 시험에서 새 작업을 시작하는 시점을 이전 작업의 완료에 맞출지 미리 정한 도착 빈도에 맞출지 정하는 방식입니다.",
  "summary": "고정된 사용자가 응답을 받은 뒤 다음 작업을 시작하면 서버가 느려질 때 새 작업 수도 줄어듭니다. 정해진 빈도로 새 요청이 계속 들어오는 상황을 시험하려면 시작 빈도를 따로 정하고 실제로 그만큼 시작됐는지 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "metrics"
    },
    {
      "type": "related",
      "id": "quality-attribute-scenario"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Grafana k6 · Open and closed models",
      "url": "https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/",
      "checked": "2026-12-12",
      "scope": "반복 소요 시간이 새 반복의 시작 빈도에 주는 영향, 도착률 기반 실행 방식"
    },
    {
      "title": "Grafana k6 · Dropped iterations",
      "url": "https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/dropped-iterations/",
      "checked": "2026-12-12",
      "scope": "도착률 기반 실행 중 가용 가상 사용자가 없을 때 예정된 반복이 누락되는 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "가상 사용자 6명이 대기 없이 한 번에 요청 한 건씩 반복합니다. 매 요청이 정확히 2초라면 장기 평균 초당 몇 건을 시작하나요? 초당 6건씩 새 요청을 보내는 시험을 따로 설계한다면 무엇을 확인해야 하나요?",
    "answer": "한 사람당 2초에 한 건이므로 6÷2로 초당 3건입니다. 목표를 초당 6회 시작으로 정한 개방형 모델에서는 가용 사용자가 충분한지, 실제 시작 횟수가 목표에 맞는지, 시작하지 못한 반복이 있는지 확인합니다."
  },
  "comparisonTable": {
    "caption": "한 번의 반복에 검색 요청이 하나일 때",
    "columns": [
      "모델",
      "정하는 값",
      "응답이 느려질 때"
    ],
    "rows": [
      [
        "폐쇄형",
        "가상 사용자 수",
        "다음 반복 시작이 늦어짐"
      ],
      [
        "개방형",
        "반복 시작 빈도",
        "동시에 필요한 사용자가 늘어남"
      ]
    ]
  }
}
---

테스트용 검색 서버에 네 명의 가상 사용자가 접속합니다. 가상 사용자는 정해진 동작을 반복하는 실행 단위입니다. 이번 예에서는 한 번 반복할 때 검색 요청 한 건을 보내고 응답이 오면 즉시 다음 반복을 시작합니다.

매번 1초가 걸리면 네 명이 장기 평균으로 초당 네 건을 보냅니다. 응답이 4초로 느려지면 평균 초당 한 건으로 줄어듭니다. 진행 중인 반복을 끝내야 다음 반복을 시작하는 폐쇄형 모델입니다.

반대로 검색 요청이 기존 응답과 상관없이 초당 네 건씩 도착하는 상황도 있습니다. 개방형 모델에서는 이전 반복이 끝나기를 기다리지 않고 정해진 빈도에 맞춰 새 반복을 시작하도록 계획합니다.

k6가 예정된 시점에 쓸 가상 사용자를 찾지 못하면 해당 반복을 시작하지 못합니다. 이때 dropped_iterations 지표가 증가할 수 있습니다. 설정한 목표만 보고 서버가 초당 네 건의 부하를 실제로 받았다고 판단하면 안 됩니다.
