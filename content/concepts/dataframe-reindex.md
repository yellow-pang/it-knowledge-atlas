---
{
  "id": "dataframe-reindex",
  "name": "기준 목록에 맞춰 행 재배치하기",
  "aliases": [
    "DataFrame.reindex",
    "재색인"
  ],
  "tags": [
    "pandas",
    "결측치"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "재색인은 주어진 행이나 열 이름 목록에 맞춰 값을 다시 배치하고 원본에서 찾을 수 없는 이름에는 빈자리를 만드는 연산입니다.",
  "summary": "거래가 없던 날은 집계표에서 행 자체가 빠질 수 있습니다. 기준 목록을 사용하면 누락된 행과 원래부터 값이 없는 행을 구분할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "dataframe-selection"
    },
    {
      "type": "related",
      "id": "sql-join"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.DataFrame.reindex.html",
      "title": "pandas · DataFrame.reindex",
      "scope": "reindex에 따른 이름 추가와 제거 및 fill_value 적용 범위",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "판매가 있던 제품만 나온 표를 최신 제품 목록으로 재색인했더니 총매출이 줄었습니다. 먼저 찾아볼 제품은 무엇인가요?",
    "answer": "원래 집계에는 있지만 기준 목록에는 없는 제품을 찾습니다. 단종 제품도 보고 기간의 판매 실적에 들어가야 한다면 기준 목록에 포함해야 합니다."
  }
}
---

도서관별 대출 집계에서 중앙관은 8건이고 동관은 집계 실패로 대출 수가 비어 있습니다. 서관은 정상적으로 영업했지만 대출이 없어 집계표에 행 자체가 없습니다.

도서관 이름을 행 인덱스로 두고 중앙관, 서관, 동관 순의 목록으로 reindex를 실행합니다. 기존 중앙관과 동관 값을 해당 위치로 옮기고 서관 행을 새로 만듭니다.

이때 fill_value=0을 지정하면 새로 생긴 서관의 대출 수에는 0이 들어갑니다. 이미 존재하던 동관의 결측은 그대로 남아 집계 실패를 드러냅니다.

목록에서 누락된 원래 행은 결과에 남지 않습니다. 기준표가 낡아 신설 도서관이 빠지지는 않았는지, 자료가 없는 이유를 정말 0건으로 보아도 되는지 확인합니다.
