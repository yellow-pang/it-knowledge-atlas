---
{
  "id": "postgres-gist",
  "name": "구간 겹침을 찾는 GiST 인덱스",
  "aliases": [
    "Generalized Search Tree",
    "GiST"
  ],
  "tags": [
    "PostgreSQL",
    "구간 검색"
  ],
  "domains": [
    "database"
  ],
  "definition": "GiST는 자료형에 맞는 검색 규칙을 연결해 구간 겹침 같은 다양한 조건으로 탐색하는 PostgreSQL의 트리 인덱스 구조입니다.",
  "summary": "두 예약의 시작 시각이 달라도 일부 시간대가 겹칠 수 있습니다. 예약 구간을 하나의 값으로 저장하면 겹침을 직접 묻는 조건을 쓸 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-index"
    },
    {
      "type": "prerequisite",
      "id": "postgres-range"
    },
    {
      "type": "compare",
      "id": "postgres-gin"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/indexes-types.html",
      "title": "PostgreSQL 18 · Index Types",
      "scope": "GiST의 연산자 클래스별 검색 방식",
      "checked": "2026-12-12"
    },
    {
      "url": "https://www.postgresql.org/docs/18/rangetypes.html",
      "title": "PostgreSQL 18 · Range Types",
      "scope": "범위 자료형의 겹침 연산과 GiST 인덱스 지원",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 노선에서 이미 4번 역부터 8번 역 직전까지 좌석을 팔았습니다. 8번 역부터 10번 역 직전까지도 중복 판매로 검색될까요?",
    "answer": "두 범위가 공유하는 구간이 없어 &&는 거짓입니다. 끝 역을 포함하지 않는다는 판매 규칙이 이 판정과 일치해야 합니다."
  }
}
---

장비 사용 시각을 정수 시간으로 기록합니다. 9시부터 12시까지 사용한 사람이 있으면 11시부터 13시까지 빌리려는 사람과 한 시간이 겹칩니다. 시작 시각이 11시인 기록만 찾으면 이 예약을 놓칩니다.

범위 열인 slot에 GiST 인덱스를 만들고 slot && int4range(11,13)으로 겹침을 묻습니다. 범위용 규칙에 따라 트리에서 겹칠 가능성이 없는 가지를 제외할 수 있습니다.

시작은 포함하고 끝은 제외하는 구간이므로 13시에 시작하는 예약은 검색 결과에 들지 않습니다. 시간 경계를 정한 방식에 따라 사용 가능한 시각도 달라집니다.

이 인덱스만 만들었다고 서로 겹치는 예약의 저장이 금지되지는 않습니다. 저장 단계까지 막으려면 장비별 겹침을 배제하는 제약 조건도 설계해야 합니다.
