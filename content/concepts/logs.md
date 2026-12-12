---
{
  "id": "logs",
  "name": "로그",
  "aliases": [
    "Log",
    "Logs",
    "Logging",
    "로깅",
    "이벤트 로그"
  ],
  "tags": [
    "Grafana Loki",
    "요청 번호",
    "발생 시각"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "로그는 프로그램에서 일어난 개별 사건과 당시 상황을 남긴 기록입니다.",
  "summary": "느린 요청의 시작과 완료, 중간 단계를 같은 번호로 기록해 두면 시간을 많이 쓴 구간을 찾을 수 있습니다. 같은 시각에 다른 요청이 섞일 수 있으므로 시간순으로 이웃한 두 줄이 한 요청인지 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "metrics"
    },
    {
      "type": "compare",
      "id": "metrics"
    },
    {
      "type": "related",
      "id": "http-message"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OpenTelemetry · Logs Data Model",
      "url": "https://opentelemetry.io/docs/specs/otel/logs/data-model/",
      "checked": "2026-12-12",
      "scope": "Timestamp와 ObservedTimestamp의 차이, 사건 내용과 속성. 요청 번호는 가상의 앱에서 정의한 속성"
    },
    {
      "title": "Grafana Loki · README",
      "url": "https://github.com/grafana/loki",
      "checked": "2026-12-12",
      "scope": "로그 내용과 스트림 레이블 색인의 차이"
    },
    {
      "title": "Grafana Loki · Understand labels",
      "url": "https://grafana.com/docs/loki/latest/get-started/labels/",
      "checked": "2026-12-12",
      "scope": "레이블로 로그 묶음을 좁히는 순서와 고유값이 많은 항목의 처리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 서버가 요청 A를 시작한 뒤 0.1초에 A의 DB 연결 대기를 시작하고 0.2초에 B의 연결을 얻었습니다. A의 연결은 1.1초에 얻고 A는 1.3초에 끝났습니다. A의 연결 대기 시간과 전체 시간은 얼마이며, B의 기록은 왜 빼야 할까요?",
    "answer": "A는 1.1−0.1로 1초 동안 연결을 기다렸고 전체 시간은 1.3초입니다. B는 요청 번호가 달라 A의 대기가 끝난 시점을 알려 주지 않습니다."
  },
  "comparisonTable": {
    "caption": "느린 복습 저장을 조사할 때",
    "columns": [
      "확인할 점",
      "메트릭 예",
      "로그 예"
    ],
    "rows": [
      [
        "대상",
        "5분간 완료한 요청",
        "요청 A"
      ],
      [
        "관찰",
        "100건 중 5건 지연",
        "1.3초 중 연결 대기 1초"
      ],
      [
        "다음 질문",
        "언제 비율이 늘었나",
        "무엇 때문에 기다렸나"
      ]
    ]
  }
}
---

복습 저장 100건 중 5건이 0.5초를 넘겼습니다. 어느 단계에서 지연됐는지 살펴보려고 해당 시간대의 앱 로그를 엽니다. 이 예에서는 앱이 요청마다 임시 번호를 붙이고 발생 시각과 처리 단계를 남겼습니다.

같은 서버에서 요청 A가 시작한 시각을 0초로 잡습니다. 0.1초에 A가 데이터베이스(DB) 연결을 기다리기 시작했습니다. 바로 다음 줄은 0.2초에 연결을 얻었다고 하지만 번호가 B입니다.

A의 번호를 따라가니 1.1초에 연결을 얻고 1.3초에 저장을 끝냈습니다. 전체 1.3초 중 연결을 기다린 시간이 1초입니다. 연결을 얻기까지 왜 오래 걸렸는지는 다른 기록이나 지표를 더 봐야 합니다.

로그를 모아 검색하는 도구인 Loki는 같은 레이블이 붙은 기록을 묶습니다. 서비스 이름처럼 종류가 적은 값을 레이블로 쓰고, 시간과 서비스로 범위를 좁힌 뒤 기록 안에서 요청 번호를 찾을 수 있습니다. 매번 다른 번호를 레이블로 쓰면 묶음이 지나치게 많아집니다.
