---
{
  "id": "ordered-category",
  "name": "순서가 있는 범주형 데이터",
  "aliases": [
    "Ordered Categorical",
    "순서형 범주"
  ],
  "tags": [
    "pandas",
    "자료형"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "순서형 범주는 허용하는 값의 목록과 값 사이의 순서를 함께 정의한 자료형입니다.",
  "summary": "고객 만족도처럼 단계에는 순서가 있어도 단계 사이 거리는 정해져 있지 않을 수 있습니다. 글자 정렬에 맡기지 않고 분류 순서를 명시합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "csv-column-types"
    },
    {
      "type": "compare",
      "id": "numeric-coercion"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/user_guide/categorical.html",
      "title": "pandas · Categorical data",
      "scope": "Categorical의 categories 및 ordered 설정과 정의한 순서에 따른 정렬",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "업무 단계가 접수, 검토, 완료일 때 중간에 보류 단계가 추가됐습니다. 기존 범주형으로 일괄 변환하면 어떤 문제가 생기나요?",
    "answer": "보류가 허용 목록에 없어 결측으로 바뀔 수 있습니다. 보류가 모든 업무에서 같은 순서에 놓이는지 확인하고 별도 상태로 둘지도 결정합니다."
  }
}
---

설문 응답에는 만족, 보통, 불만족이 있습니다. 사전순으로 정렬하면 만족이 먼저 나와 낮은 만족도부터 읽으려는 보고서의 순서와 다릅니다.

pandas의 Categorical에서 categories에 불만족, 보통, 만족을 차례로 지정하고 ordered=True를 줍니다. 이 열을 오름차순으로 정렬하면 미리 정한 단계 순서를 따릅니다.

목록에 없는 매우 만족이라는 응답을 기존 범주에 그대로 변환하면 결측이 될 수 있습니다. 설문 문항이 개정된 시점과 새 응답을 먼저 확인하고 분류 목록을 갱신해야 합니다.

순서를 숫자 1, 2, 3으로 바꿔 저장해도 보통에서 만족으로 가는 차이가 다른 한 단계와 같은 크기라고 보장할 수 없습니다. 단계별 빈도와 비율을 함께 보면 해석에 도움이 됩니다.
