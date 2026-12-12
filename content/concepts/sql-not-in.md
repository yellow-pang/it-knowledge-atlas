---
{
  "id": "sql-not-in",
  "name": "NOT IN과 미정 결과",
  "aliases": [
    "NOT IN"
  ],
  "tags": [
    "제외 목록",
    "세 값 논리"
  ],
  "domains": [
    "database"
  ],
  "definition": "NOT IN은 왼쪽 값이 오른쪽 목록의 어느 값과도 같지 않은지 판정하는 SQL 조건입니다.",
  "summary": "제외 목록에 정체를 모르는 값 하나가 있으면 목록 밖이라는 사실을 확정하기 어려워집니다. 대상이 전부 사라졌을 때는 제외 목록의 NULL을 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-null"
    },
    {
      "type": "prerequisite",
      "id": "sql-exists"
    },
    {
      "type": "related",
      "id": "sql-except"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/functions-subquery.html",
      "title": "PostgreSQL 18 · Subquery Expressions",
      "scope": "오른쪽 결과에 NULL이 있고 일치하는 값이 없을 때의 미정 결과",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "취소 명단이 8과 NULL입니다. 8 NOT IN과 9 NOT IN의 결과가 WHERE에서 모두 제외되는 이유가 같은가요?",
    "answer": "8은 같은 값이 있어서 거짓입니다. 9는 NULL과의 비교 때문에 미정입니다. WHERE는 참만 받아들이므로 서로 다른 이유로 빠집니다."
  }
}
---

사물함 1번부터 3번까지 배정할 수 있습니다. 이미 배정한 번호 목록에는 2와 NULL이 들어 있습니다. NULL은 담당자가 번호를 아직 기록하지 않은 행입니다.

1 NOT IN (2, NULL)은 1 <> 2와 1 <> NULL을 모두 만족해야 합니다. 첫 비교는 참이지만 둘째는 미정이라 최종 결과도 미정입니다. 3번 역시 같고 2번은 일치하는 번호가 있어 거짓입니다. WHERE를 통과하는 행이 없습니다.

미기록 행을 무시하는 업무라면 목록을 만드는 조회에서 NULL을 빼거나 번호가 일치하는 행이 없는지 NOT EXISTS로 검사할 수 있습니다.

미기록 행이 실제 배정을 뜻할 가능성이 있다면 먼저 확인해야 합니다. SQL 조건만 고쳐서 빈 사물함을 확정할 수는 없습니다.
