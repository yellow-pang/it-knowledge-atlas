---
{
  "id": "pivot-aggregation",
  "name": "교차표의 칸마다 집계하기",
  "aliases": [
    "pandas.pivot_table",
    "집계 피벗"
  ],
  "tags": [
    "pandas",
    "집계"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "집계 피벗은 행과 열의 기준이 만나는 각 칸에 여러 관측을 모아 합계나 평균 같은 대표값을 계산하는 연산입니다.",
  "summary": "같은 원자료로도 주문당 평균액과 지점의 총매출은 다르게 나옵니다. 표를 펼치기 전에 한 칸이 무엇을 의미할지 정해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "pivot-unique"
    },
    {
      "type": "related",
      "id": "sql-aggregate"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.pivot_table.html",
      "title": "pandas · pivot_table",
      "scope": "pivot_table의 기본 평균 집계와 aggfunc 및 fill_value 적용",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "상담원별 평균 처리 시간만 있는 표에서 상담원들의 평균을 다시 단순 평균하면 센터의 건당 평균이 될까요?",
    "answer": "담당 건수가 다르면 각 상담 건의 비중이 달라집니다. 원자료에서 다시 계산하거나 상담원별 총 처리 시간과 총건수를 모아 나눕니다."
  }
}
---

성수점의 월요일 주문은 4천원과 8천원입니다. 보고서의 행에 지점을, 열에 요일을 놓고 주문액을 모으려고 합니다. 이때 성수점 월요일 칸에는 두 주문이 함께 배정됩니다.

pandas의 pivot_table에서 집계 방법을 생략하면 평균인 6천원이 들어갑니다. 질문이 그날 총매출이라면 aggfunc='sum'을 지정해 1만 2천원을 구해야 합니다.

다른 지점은 월요일에 아예 자료를 전송하지 못했을 수 있습니다. 집계 후 빈칸을 fill_value=0으로 일괄 채우면 아직 실적을 모르는 경우까지 매출 0원으로 표시됩니다.

완성된 표에 단위를 적고 원자료의 몇 칸을 직접 더해 봅니다. 총매출을 기대한다면 같은 범위에서 표에 표시한 합과 원본 금액의 합이 일치하는지도 확인합니다.
