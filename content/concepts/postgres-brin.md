---
{
  "id": "postgres-brin",
  "name": "블록 범위를 요약하는 BRIN 인덱스",
  "aliases": [
    "Block Range Index",
    "BRIN"
  ],
  "tags": [
    "PostgreSQL",
    "시계열"
  ],
  "domains": [
    "database"
  ],
  "definition": "BRIN은 연속한 저장 블록을 묶어 값의 범위 같은 요약을 기록하고 조건에 맞을 수 없는 구역을 건너뛰는 인덱스입니다.",
  "summary": "시간순으로 쌓이는 로그에서 하루치만 찾을 때 구역별 최소·최대 시각이 유용합니다. 시간 값이 곳곳에 섞여 있다면 읽어야 할 구역이 많아집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-index"
    },
    {
      "type": "compare",
      "id": "postgres-gist"
    },
    {
      "type": "related",
      "id": "postgres-explain-buffers"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/indexes-types.html",
      "title": "PostgreSQL 18 · Index Types",
      "scope": "BRIN의 연속 물리 블록 요약과 열 값의 물리적 순서 의존성",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "주문을 접수 순서대로 쌓습니다. 임의로 배정한 회원 번호에 최소·최대 BRIN을 걸면 특정 회원을 빨리 찾기 어려운 이유는 무엇인가요?",
    "answer": "여러 구역이 비슷하게 넓은 회원 번호 범위를 가질 수 있습니다. 찾는 번호를 포함할 가능성이 있는 구역이 너무 많아 건너뛰는 효과가 작습니다."
  }
}
---

온도계 기록이 들어온 순서대로 쌓입니다. 첫 번째 블록 묶음에는 1일부터 3일까지, 두 번째에는 4일부터 6일까지 측정값이 들어 있습니다.

측정일 열을 최소·최대로 요약한 BRIN 인덱스에서 5일 기록을 찾으면 첫 묶음은 읽을 필요가 없습니다. 두 번째 묶음 안에는 4일과 6일 기록도 있어 행을 읽고 날짜를 다시 확인합니다.

통신이 끊겼던 여러 장비가 지난달 기록을 한꺼번에 보내면 최근에 쓴 블록에 과거 날짜도 섞입니다. 각 묶음의 최소와 최대 사이가 넓어지면 하루를 조회해도 후보 구역이 많이 남습니다.

인덱스를 선택할 때는 행 수와 함께 실제 저장 순서를 살피고, 대표 날짜로 실행 계획에서 읽은 블록 수를 비교합니다.
