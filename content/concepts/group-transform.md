---
{
  "id": "group-transform",
  "name": "그룹 계산 결과를 원래 행에 붙이기",
  "aliases": [
    "GroupBy.transform",
    "그룹 변환"
  ],
  "tags": [
    "pandas",
    "집계"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "그룹 변환은 같은 그룹에서 구한 값을 원래 행에 대응시켜 각 행의 정보와 함께 쓸 수 있게 하는 연산입니다.",
  "summary": "개별 상품이 매장 매출에서 차지하는 비율을 구하려면 상품 매출과 매장 합계가 한 행에 모두 필요합니다. 집계한 결과를 각 행에 돌려놓는 방식이 유용합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "pandas-index-alignment"
    },
    {
      "type": "related",
      "id": "sql-window-function"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/user_guide/groupby.html",
      "title": "pandas · Group by",
      "scope": "그룹별 transform 계산의 원래 인덱스 유지와 집계값 반복",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "학급별 평균보다 각 학생의 점수가 몇 점 높은지 원래 명부에 넣으려면 어떤 값을 학생마다 붙일까요?",
    "answer": "학급별로 계산한 평균을 해당 학생의 행에 대응시킵니다. 학생 점수에서 같은 행의 학급 평균을 빼면 명부 순서를 유지한 채 차이를 구할 수 있습니다."
  }
}
---

동쪽 매장에서 판매한 두 상품의 매출은 20만원, 30만원입니다. 서쪽 매장에서는 한 상품만 10만원어치를 팔았습니다. 매장 합계만 구하면 두 행이 남고 개별 상품 정보는 사라집니다.

pandas에서 매장으로 groupby한 뒤 매출 열에 transform('sum')을 적용하면 원래 세 행에 50, 50, 10이 대응합니다. 각 금액을 옆의 합계로 나눠 40%, 60%, 100%를 구합니다.

돌려받은 합계는 매장 안에서 반복됩니다. 이 열을 다시 더한 110만원은 실제 전체 매출 60만원과 다릅니다. 총매출에는 원래 매출 열을 사용합니다.

반품까지 합쳐 매장 순매출이 0이 되는 날에는 비율을 정의할 수 없습니다. 계산 전에 분모가 0인 매장을 따로 표시합니다.
