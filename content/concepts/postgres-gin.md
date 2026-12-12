---
{
  "id": "postgres-gin",
  "name": "배열 원소를 찾는 GIN 인덱스",
  "aliases": [
    "Generalized Inverted Index",
    "GIN"
  ],
  "tags": [
    "PostgreSQL",
    "배열 검색"
  ],
  "domains": [
    "database"
  ],
  "definition": "GIN은 문서나 배열에서 구성 요소를 추출해 각 요소가 들어 있는 행을 찾도록 만든 PostgreSQL 인덱스 방식입니다.",
  "summary": "강좌 하나에 태그가 여러 개 붙으면 태그별로 해당 강좌의 위치를 따로 기록할 수 있습니다. 포함 조건과 인덱스가 지원하는 연산자가 맞는지 살펴봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-index"
    },
    {
      "type": "prerequisite",
      "id": "postgres-array"
    },
    {
      "type": "related",
      "id": "inverted-index"
    },
    {
      "type": "related",
      "id": "query-plan"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/indexes-types.html",
      "title": "PostgreSQL 18 · Index Types",
      "scope": "GIN의 구성 요소별 역색인과 배열 포함 연산자 지원",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "여행지마다 시설 배열이 있습니다. 주차장과 수영장 중 하나만 있어도 되는데 두 값을 배열에 담아 @>로 검색하면 왜 빠지는 곳이 생길까요?",
    "answer": "@>는 둘 다 요구합니다. 배열의 공통 원소가 하나라도 있는지 묻는 && 연산자를 검토합니다. 기본 배열 GIN은 이 연산도 지원합니다."
  }
}
---

1번 강좌에 수학과 통계, 2번에 통계, 3번에 수학과 음악이라는 태그가 붙어 있습니다. 두 과목 수학과 통계를 모두 다루는 강좌를 찾고 싶습니다.

태그 배열에 GIN 인덱스를 만들면 수학에서 1번과 3번, 통계에서 1번과 2번으로 찾아갈 단서가 생깁니다. 두 목록에 함께 나오는 1번이 조건에 맞습니다.

PostgreSQL의 기본 배열 연산자 클래스에서는 tags @> ARRAY['수학','통계']처럼 오른쪽 원소를 모두 포함하는지 검사하는 식을 지원합니다. 입력 순서까지 같은 배열을 찾는 조건과 구별해야 합니다.

강좌 세 건처럼 표가 작거나 거의 모든 강좌에 붙은 태그를 찾으면 전체를 순서대로 읽는 편이 쌀 수 있습니다. 실행 계획으로 실제 선택을 확인합니다.
