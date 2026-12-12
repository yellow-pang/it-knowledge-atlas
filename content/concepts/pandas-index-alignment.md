---
{
  "id": "pandas-index-alignment",
  "name": "행 이름에 맞춘 열 대입",
  "aliases": [
    "Index Alignment",
    "레이블 정렬"
  ],
  "tags": [
    "pandas",
    "열 대입"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "인덱스 정렬은 행 이름이 있는 값을 표에 대입할 때 같은 이름끼리 짝을 지어 각 행에 값을 놓는 동작입니다.",
  "summary": "금액 목록과 주문표의 순서가 서로 달라도 행 이름이 주문 번호로 맞춰져 있다면 바른 주문에 붙일 수 있습니다. 이름이 맞지 않는 경우도 살펴봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "dataframe-selection"
    },
    {
      "type": "related",
      "id": "dataframe-reindex"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/user_guide/indexing.html",
      "title": "pandas · Indexing and selecting data",
      "scope": "loc를 통한 Series 대입 시 인덱스 이름에 따른 정렬",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "직원 이름순 명단과 근속 연수순 급여표에 행 번호를 새로 붙였습니다. 두 표의 행 번호가 같은지 확인하면 충분할까요?",
    "answer": "같은 번호가 서로 다른 직원을 가리킬 수 있습니다. 공통 사번을 행 이름으로 지정하고 사번의 중복과 누락을 확인한 뒤 급여를 붙입니다."
  }
}
---

주문표의 인덱스는 A, B, C입니다. 별도 집계에서 받은 배송비는 B가 3000원, A가 1000원 순이고 C의 배송비는 빠져 있습니다.

배송비를 주문 번호가 인덱스인 pandas Series로 두고 주문표의 새 열에 대입합니다. 이때 첫 번째 값 3000원이 바로 A에 들어가지 않습니다. A에는 같은 이름의 1000원, B에는 3000원이 들어가고 C는 결측으로 남습니다.

대입하기 전에 배송비를 단순 값 목록으로 바꾸면 어떤 주문에 속했는지 표시가 사라집니다. 길이까지 같아도 순서가 다르면 잘못 붙을 수 있습니다.

특히 두 표에 독립적으로 부여한 0부터 시작하는 번호는 서로 같아도 같은 대상을 뜻하지 않을 수 있습니다. 실제 주문 번호를 기준으로 정렬해야 합니다.
