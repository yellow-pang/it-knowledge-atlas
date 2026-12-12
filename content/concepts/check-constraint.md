---
{
  "id": "check-constraint",
  "name": "값의 범위를 지키는 CHECK",
  "aliases": [
    "CHECK",
    "Check Constraint",
    "체크 제약 조건"
  ],
  "tags": [
    "NOT NULL",
    "무결성"
  ],
  "domains": [
    "database"
  ],
  "definition": "CHECK는 행을 추가하거나 고칠 때 지정한 조건식이 거짓이면 변경을 거절하는 제약입니다.",
  "summary": "도서 가격이 음수면 안 된다는 규칙과 가격을 반드시 적어야 한다는 규칙은 서로 다릅니다. PostgreSQL에서 두 규칙을 모두 지키려면 CHECK와 NOT NULL을 함께 씁니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-null"
    },
    {
      "type": "related",
      "id": "acid"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 5.5.1·2 검사와 널 금지",
      "url": "https://www.postgresql.org/docs/18/ddl-constraints.html",
      "checked": "2026-12-12",
      "scope": "CHECK가 참과 미정을 허용하는 조건과 NOT NULL의 역할"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "가격에 CHECK (price >= 0)만 있을 때 0, -1, NULL은 각각 어떻게 될까요? 가격 누락까지 막으려면 무엇이 필요할까요?",
    "answer": "0은 참이어서 통과하고 -1은 거짓이어서 거절됩니다. NULL은 미정이어서 통과하므로 NOT NULL을 추가합니다."
  }
}
---

기증 도서에는 가격 0을 허용하고 음수는 거부하려 합니다. 가격 열에 CHECK (price >= 0)을 두면 0은 통과하고 -1은 거절됩니다.

가격을 NULL로 보냈다고 합시다. 비교 결과는 미정입니다. PostgreSQL의 CHECK는 조건이 거짓일 때만 거절하므로 이 검사만으로는 값이 빠지는 것을 막지 못합니다.

NOT NULL을 함께 두면 가격 자체가 없는 행도 거절됩니다. 양쪽 규칙을 통과해도 8천 원을 8만 원으로 잘못 입력한 경우는 잡지 못합니다. 두 수 모두 허용 범위 안에 있기 때문입니다.
