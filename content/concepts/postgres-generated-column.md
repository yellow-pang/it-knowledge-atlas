---
{
  "id": "postgres-generated-column",
  "name": "생성 열과 계산식",
  "aliases": [
    "Generated Column",
    "GENERATED ALWAYS AS"
  ],
  "tags": [
    "저장 생성 열",
    "파생 값"
  ],
  "domains": [
    "database"
  ],
  "definition": "생성 열은 같은 행의 다른 값에 선언한 식을 적용해 데이터베이스가 값을 계산하는 열입니다.",
  "summary": "판매 수량과 단가가 바뀔 때마다 공급가액을 따로 고치면 세 값이 어긋날 수 있습니다. 두 입력에서 계산되는 값은 하나의 식으로 관리할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "entity-attribute"
    },
    {
      "type": "prerequisite",
      "id": "sql-changes"
    },
    {
      "type": "compare",
      "id": "postgres-identity"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/ddl-generated-columns.html",
      "title": "PostgreSQL 18 · Generated Columns",
      "scope": "저장 생성 열의 계산 시점과 같은 행 참조, 생성식의 제한",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "생년월일에서 오늘 기준 나이를 계산해 저장 생성 열로 두자는 제안에 어떤 문제가 있나요?",
    "answer": "행을 수정하지 않아도 날짜가 흐르면 나이가 바뀝니다. 현재 날짜에 의존하는 식은 불변식 요건에도 맞지 않으므로 기준일을 정해 조회할 때 계산합니다."
  }
}
---

주문 한 줄의 수량 qty는 3개, 주문 당시의 단가 price는 800원입니다. 합계 amount는 qty와 price를 곱한 값입니다. 이 예에서는 할인과 세금을 별도로 다루지 않습니다.

PostgreSQL에서 amount를 정수 열로 선언하고 GENERATED ALWAYS AS (qty * price) STORED를 붙입니다. 행을 저장할 때 2,400원이 계산됩니다. 수량만 4개로 수정하면 합계도 3,200원으로 다시 저장됩니다.

기본값으로 최초 한 번만 2,400원을 지정했다면 수량을 바꿔도 합계가 이렇게 따라 바뀌지는 않습니다. 생성 열에는 원하는 합계를 직접 덮어쓰는 대신 입력을 수정합니다.

생성식에서 다른 표의 현재 판매가를 조회할 수는 없습니다. 과거 거래의 재현을 위해서도 당시 단가를 주문 행에 남길 이유가 있습니다.
