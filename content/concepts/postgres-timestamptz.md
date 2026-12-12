---
{
  "id": "postgres-timestamptz",
  "name": "시각과 시간대가 있는 타임스탬프",
  "aliases": [
    "timestamptz",
    "timestamp with time zone"
  ],
  "tags": [
    "표준시",
    "현지 시각"
  ],
  "domains": [
    "database"
  ],
  "definition": "PostgreSQL의 timestamptz는 입력의 시간대 정보를 이용해 한 시점을 정하고 조회할 때 설정된 시간대로 표현하는 자료형입니다.",
  "summary": "한 거래의 표시 날짜가 사용자마다 다를 수 있습니다. 실제 시점이 필요한지, 입력자가 사용한 지역 이름도 보존할지 구분합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-table"
    },
    {
      "type": "related",
      "id": "sql-order-limit"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/datatype-datetime.html",
      "title": "PostgreSQL 18 · Date/Time Types",
      "scope": "시간대가 있는 타임스탬프의 UTC 변환과 출력 시점의 시간대 적용",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "UTC로 6월 30일 18시인 사건은 UTC보다 9시간 빠른 곳에서 언제인가요? 두 표시 날짜가 다르면 사건도 두 건일까요?",
    "answer": "7월 1일 03시입니다. 두 표기는 같은 시점을 가리킬 수 있으므로 서로 다른 날짜 문자열만으로 별개 사건이라고 할 수 없습니다."
  }
}
---

서울에서 1월 2일 새벽 1시에 결제했습니다. 이 예에서 서울은 UTC보다 9시간 빠릅니다. 시차를 빼면 UTC 기준으로는 전날인 1월 1일 오후 4시입니다.

2026-01-02 01:00+09와 2026-01-01 16:00+00을 각각 timestamptz로 읽으면 같은 시점입니다. 두 기록을 서울 기준으로 표시하면 모두 2일 새벽 1시입니다.

입력에 쓴 지역 이름이나 원래의 시차를 별도 속성으로 보관하지는 않습니다. 주문이 접수된 지점의 시간대를 다시 확인해야 한다면 지점 또는 시간대 이름도 따로 남깁니다.

시간대가 없는 timestamp로 현지 시계의 숫자만 적었다면 지역을 알아야 한 시점을 정할 수 있습니다. 입력할 때 지역을 생략한 자료를 처리할 기준부터 정해야 합니다.
