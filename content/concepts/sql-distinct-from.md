---
{
  "id": "sql-distinct-from",
  "name": "NULL을 포함한 값 변경 비교",
  "aliases": [
    "IS DISTINCT FROM",
    "IS NOT DISTINCT FROM"
  ],
  "tags": [
    "변경 감지",
    "널 비교"
  ],
  "domains": [
    "database"
  ],
  "definition": "IS DISTINCT FROM은 어느 쪽에 NULL이 있어도 두 값의 차이를 참이나 거짓으로 판정하는 SQL 조건입니다.",
  "summary": "주소의 수정 전후를 비교할 때 기존 주소를 삭제한 경우와 빈칸에 새로 주소를 쓴 경우도 찾아야 합니다. 일반적인 부등 비교는 두 경우 모두 미정이 됩니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-null"
    },
    {
      "type": "related",
      "id": "sql-distinct"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/functions-comparison.html",
      "title": "PostgreSQL 18 · Comparison Functions and Operators",
      "scope": "두 NULL을 같은 것으로 다루는 비교 술어와 반대 조건",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "연락처 두 개를 비교합니다. (NULL, NULL), (NULL, '123'), ('123', '123') 중 IS NOT DISTINCT FROM이 참인 쌍은 무엇인가요?",
    "answer": "첫째와 셋째 쌍입니다. 양쪽 모두 NULL이거나 실제 값이 같은 경우를 고릅니다. 한쪽만 NULL인 둘째 쌍은 제외됩니다."
  }
}
---

책의 대출 기한을 변경한 행만 골라 알림을 보내려 합니다. 기한이 없는 상태를 NULL로 기록하고 변경 전과 후에 각각 old_day, new_day라는 날짜 열을 둡니다.

WHERE old_day <> new_day로는 어제까지 기한이 없던 책에 오늘 새 날짜가 정해진 경우를 찾지 못합니다. 한쪽이 NULL이면 조건이 참으로 확정되지 않기 때문입니다.

WHERE old_day IS DISTINCT FROM new_day는 한쪽에만 날짜가 있을 때 참입니다. 날짜가 서로 달라도 참이고, 양쪽 모두 기한이 없으면 거짓입니다.

여기에는 ‘기한 없음’이라는 의미를 두 NULL에 공통으로 부여했습니다. 서로 다른 두 사람의 나이를 둘 다 모른다고 해서 나이까지 같다고 추론할 수는 없습니다.
