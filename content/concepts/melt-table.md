---
{
  "id": "melt-table",
  "name": "여러 측정 열을 긴 표로 바꾸기",
  "aliases": [
    "pandas.melt",
    "와이드 투 롱"
  ],
  "tags": [
    "pandas",
    "형태 변환"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "긴 표 변환은 여러 열의 이름을 한 열의 값으로 옮기고 그 이름에 대응하는 측정값을 다른 열에 모으는 작업입니다.",
  "summary": "월 이름이 열로 늘어선 매출표를 점포, 월, 매출 세 열로 바꾸면 여러 달을 같은 계산 규칙으로 처리하기 쉽습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-table"
    },
    {
      "type": "related",
      "id": "list-explode"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.melt.html",
      "title": "pandas · melt",
      "scope": "melt의 id_vars와 value_vars 및 변수 열과 값 열의 이름 지정",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 환자의 오전 체온과 오후 체온을 긴 표로 옮기려 합니다. 환자 번호 외에 측정일도 남겨야 하는 이유는 무엇인가요?",
    "answer": "여러 날짜에 걸쳐 같은 환자가 반복될 수 있습니다. 환자 번호와 날짜, 오전 또는 오후가 있어야 각 체온이 언제 누구에게서 나온 값인지 구별됩니다."
  }
}
---

매장 A의 1월 매출은 8만원이고 2월은 6만원입니다. 매장 B의 두 달 매출은 3만원과 9만원입니다. 원래 표에는 매장마다 한 행이 있고 월마다 열이 하나씩 있습니다.

pandas의 melt에서 id_vars에는 매장, value_vars에는 두 월의 열을 지정합니다. var_name으로 월, value_name으로 매출을 정하면 A와 1월과 8이 한 행에 담기고 전체는 네 행이 됩니다.

매장 면적 열도 들어 있다면 매출 열과 구분해야 합니다. 숫자라는 이유만으로 면적까지 같은 값 열에 넣으면 월과 면적이라는 서로 다른 종류가 섞입니다.

변환 후에는 매장과 월을 함께 보아야 어떤 관측인지 알 수 있습니다. 매장 번호가 지역마다 반복된다면 지역도 변환 중에 유지할 식별 열로 지정합니다.
