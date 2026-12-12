---
{
  "id": "merge-cardinality",
  "name": "결합 키의 중복 검증",
  "aliases": [
    "Merge Validation",
    "merge validate"
  ],
  "tags": [
    "pandas",
    "관계 검증"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "결합 관계 검증은 두 표를 연결할 때 어느 쪽의 결합 키가 한 번만 나타나야 하는지 선언하고 그 조건을 검사하는 절차입니다.",
  "summary": "거래 내역의 거래처 번호는 반복돼도 되지만 거래처 명부에 같은 번호가 두 번 나오면 거래 건수가 불어날 수 있습니다. 결합 전에 기대한 관계를 정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "relationship-cardinality"
    },
    {
      "type": "prerequisite",
      "id": "duplicate-detection"
    },
    {
      "type": "related",
      "id": "sql-join"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.merge.html",
      "title": "pandas · merge",
      "scope": "merge의 validate 옵션이 검사하는 좌우 키의 유일성",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 팀에 여러 직원이 있을 수 있습니다. 팀 명부를 왼쪽에, 직원을 오른쪽에 놓을 때 어느 쪽의 팀 번호가 유일해야 하나요?",
    "answer": "팀 명부의 팀 번호가 한 번씩이어야 합니다. 이 방향에서 validate='one_to_many'는 왼쪽의 유일성을 확인합니다."
  }
}
---

카페에서 원두 A를 2봉, 3봉씩 두 번 주문했습니다. 가격표에도 원두 A가 두 줄로 올라 있습니다. 상품 코드로 연결하면 주문 한 건마다 두 가격이 붙어 네 행이 만들어집니다.

결과표에서 봉지 수를 더하면 원래 5봉이 10봉이 됩니다. pandas의 merge에서 주문표를 왼쪽에 놓고 validate='many_to_one'을 지정하면 오른쪽 가격표의 코드 중복 때문에 결합이 실패합니다.

가격표에 과거 가격과 현재 가격이 공존한다면 어느 한 줄을 임의로 지우기 어렵습니다. 기준일에 유효한 가격만 남기거나 적용 시점을 결합 조건에 반영해야 합니다.

오른쪽 키가 유일하더라도 모든 주문에 짝이 있다는 보장은 없습니다. 키 중복 검사와 대응하는 가격을 찾지 못한 건의 검사를 구분합니다.
