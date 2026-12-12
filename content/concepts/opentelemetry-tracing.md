---
{
  "id": "opentelemetry-tracing",
  "name": "OpenTelemetry로 요청 흐름 추적하기",
  "aliases": [
    "OpenTelemetry",
    "OTel",
    "분산 추적",
    "Distributed Tracing",
    "Trace Context"
  ],
  "tags": [
    "트레이스 ID",
    "스팬 ID",
    "부모 스팬",
    "문맥 전파"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "분산 추적은 한 요청이 여러 서비스를 거치며 실행한 작업을 서로 연결해 처리 순서와 소요 시간을 살피는 방법입니다.",
  "summary": "OpenTelemetry에서는 전체 요청 흐름에 같은 트레이스 ID를 쓰고 그 안의 작업마다 스팬 ID를 붙입니다. 부모 작업 안에서 두 자식 작업이 겹쳐 실행됐다면 각 시간을 모두 더해도 전체 대기 시간은 나오지 않습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "logs"
    },
    {
      "type": "prerequisite",
      "id": "client-server"
    },
    {
      "type": "related",
      "id": "metrics"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OpenTelemetry · Context propagation",
      "url": "https://opentelemetry.io/docs/concepts/context-propagation/",
      "checked": "2026-12-12",
      "scope": "서비스 간 트레이스 ID와 스팬 ID 전파, 새 스팬의 부모 지정"
    },
    {
      "title": "OpenTelemetry · Traces",
      "url": "https://opentelemetry.io/docs/concepts/signals/traces/",
      "checked": "2026-12-12",
      "scope": "Spans와 Span Context 절의 작업 단위, 시작·종료 시각과 식별자"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 시간축에서 한 요청의 부모 스팬은 0~100밀리초, 두 자식 스팬은 10~70밀리초와 40~90밀리초입니다. 두 자식이 공유하는 흐름 식별자는 무엇인가요? 두 자식이 동시에 실행된 시간과 부모의 전체 소요 시간은 각각 얼마인가요?",
    "answer": "같은 트레이스 ID를 사용하고 각 스팬 ID는 다릅니다. 두 자식은 40에서 70까지 30밀리초 겹칩니다. 부모는 처음부터 끝까지 100밀리초이고 그 안에 자식 실행 구간도 포함됩니다."
  }
}
---

강의 상세 페이지를 열면 화면 서비스가 강의 소개와 수강 후기 서비스를 함께 호출합니다. 각 서비스 로그에 요청이 많아서 시각만 보고 어느 호출이 같은 화면에 속하는지 구별하기 어렵습니다.

OpenTelemetry에서 한 요청을 따라 이어지는 작업 전체를 트레이스라고 합니다. 그 안에서 시작과 끝을 기록하는 개별 작업이 스팬입니다. 같은 트레이스의 스팬들은 트레이스 ID를 공유하면서도 각각 자기 스팬 ID를 가집니다.

호출하는 쪽은 현재 흐름과 작업을 가리키는 두 ID를 요청에 실어 보냅니다. 이 정보를 받은 쪽은 같은 트레이스에 새 스팬을 만들고 전달받은 작업을 부모로 연결합니다. 이렇게 정보를 건네는 과정을 문맥 전파라고 합니다.

같은 시간축에서 화면 작업이 0밀리초에 시작해 120밀리초에 끝났습니다. 소개 조회는 10~80밀리초, 후기 조회는 30~100밀리초에 진행됐습니다. 둘은 각 70밀리초지만 30~80밀리초의 50밀리초가 겹칩니다.

두 조회 중 하나라도 진행된 구간은 70 + 70 − 50으로 90밀리초입니다. 두 작업 모두 부모의 120밀리초 안에 들어 있으므로 부모 시간까지 더해 260밀리초가 걸렸다고 해석하면 같은 시간을 거듭 세게 됩니다.
