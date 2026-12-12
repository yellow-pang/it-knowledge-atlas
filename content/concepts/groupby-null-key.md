---
{
  "id": "groupby-null-key",
  "name": "분류값이 없는 행까지 집계하기",
  "aliases": [
    "GroupBy dropna",
    "결측 키 집계"
  ],
  "tags": [
    "pandas",
    "집계"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "결측 키 집계는 분류 기준이 비어 있는 행을 그룹 계산에 포함할지 정하고 필요하면 별도 묶음으로 세는 방법입니다.",
  "summary": "전체 매출과 경로별 매출을 합한 값이 다를 때는 금액 누락과 경로 누락을 구분합니다. 금액이 있어도 분류 키가 없으면 기본 집계에서 제외될 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "pandas-isna"
    },
    {
      "type": "related",
      "id": "group-transform"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.DataFrame.groupby.html",
      "title": "pandas · DataFrame.groupby",
      "scope": "groupby의 dropna 설정에 따른 누락된 그룹 키 처리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "부서별 인원 합계가 재직자 수보다 작습니다. 발령 대기자의 부서가 비어 있다면 어떻게 확인할까요?",
    "answer": "부서가 결측인 그룹도 포함해 행 수를 세고 차이와 비교합니다. 인원 한 명이 한 행인지, 부서 칸이 빈 문자열인지 실제 결측인지도 확인합니다."
  }
}
---

쇼핑몰에 검색 광고를 통한 5만원, 직접 방문 3만원, 유입 경로를 알 수 없는 2만원의 주문이 있습니다. 주문표 전체 합계는 10만원입니다.

pandas의 groupby에서 경로 열을 기준으로 묶으면 기본적으로 키가 결측인 행을 빼고 계산합니다. 경로별 매출에는 5만원과 3만원만 나타나므로 이를 더하면 8만원입니다.

dropna=False를 주면 경로 미상에 해당하는 묶음이 생겨 2만원을 따로 확인할 수 있습니다. 이는 알 수 없는 경로를 한데 모은 것이므로 실제 모두 같은 곳에서 유입됐다는 뜻은 아닙니다.

금액 자체가 누락된 주문은 이 설정만으로 채워지지 않습니다. 분류별 행 수와 금액이 있는 건수를 나눠 살펴야 원인을 좁힐 수 있습니다.
