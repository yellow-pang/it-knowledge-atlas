---
{
  "id": "postgres-array",
  "name": "PostgreSQL 배열과 첨자",
  "aliases": [
    "SQL Array",
    "PostgreSQL ARRAY"
  ],
  "tags": [
    "배열 첨자",
    "슬라이스"
  ],
  "domains": [
    "database"
  ],
  "definition": "PostgreSQL 배열은 같은 자료형의 여러 값을 순서와 함께 한 열에 저장하고 위치 번호로 접근할 수 있는 자료형입니다.",
  "summary": "분기별 목표처럼 위치마다 의미가 정해져 있으면 배열이 간결합니다. 위치 번호가 어디서 시작하는지는 사용하는 언어나 배열 선언에 따라 달라질 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-table"
    },
    {
      "type": "related",
      "id": "array"
    },
    {
      "type": "related",
      "id": "junction-table"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/arrays.html",
      "title": "PostgreSQL 18 · Arrays",
      "scope": "기본 첨자와 사용자 지정 하한, 범위 밖 첨자의 결과",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "기본 배열 ARRAY[8, 4, 9]의 1번과 4번 원소를 읽습니다. 각각 무엇이며 NULL만 보고 저장된 값이 미정임을 확정할 수 있을까요?",
    "answer": "1번은 8이고 4번은 범위 밖이라 NULL입니다. 실제 원소의 미정과 구별하려면 배열의 범위도 확인합니다."
  }
}
---

한 팀이 네 분기의 판매 목표를 ARRAY[10, 15, 13, 20]으로 기록했습니다. 기본 배열에서 첫 원소의 첨자는 1입니다. targets[2]는 둘째 분기의 15이고 targets[2:3]은 둘째와 셋째 값을 담은 배열입니다.

이 배열에서 targets[0]은 처음 값을 주지 않습니다. 범위를 벗어난 원소를 요청했으므로 NULL입니다. 원소 자체가 미정인 경우에도 NULL이 보일 수 있습니다.

PostgreSQL에서는 하한을 다른 값으로 만들 수도 있습니다. 외부에서 가져온 배열이라면 array_lower(targets, 1)로 첫 번째 차원의 시작 위치를 확인합니다.

분기별로 담당자와 수정 이력을 붙여야 한다면 각 분기를 별도 행으로 만들고 팀과 분기를 키로 쓰는 편이 다루기 쉽습니다.
