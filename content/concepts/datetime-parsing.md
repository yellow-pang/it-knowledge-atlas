---
{
  "id": "datetime-parsing",
  "name": "날짜 해석 규칙 지정",
  "aliases": [
    "Date Parsing",
    "to_datetime"
  ],
  "tags": [
    "날짜",
    "형 변환"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "날짜 해석은 문자열에서 연도, 월, 일 등의 위치와 형식을 정해 시간 계산이 가능한 값으로 바꾸는 일입니다.",
  "summary": "월과 일이 모두 12 이하인 날짜는 순서를 거꾸로 읽어도 오류가 나지 않을 수 있습니다. 날짜가 유효한지 확인하는 일과 형식을 확인하는 일을 구분합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "csv-column-types"
    },
    {
      "type": "compare",
      "id": "numeric-coercion"
    },
    {
      "type": "related",
      "id": "postgres-timestamptz"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.to_datetime.html",
      "title": "pandas · to_datetime",
      "scope": "to_datetime의 format 지정과 변환 실패 시 NaT 처리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 업체 모두 01/02/2026을 보내지만 한 곳은 1월 매출, 다른 곳은 2월 매출로 기록했습니다. 전체에 같은 형식을 적용해도 될까요?",
    "answer": "각 업체가 월과 일을 적는 순서를 확인해야 합니다. 같은 문자열이 서로 다른 날짜를 뜻할 수 있으므로 업체별로 해석한 뒤 합산합니다."
  }
}
---

예약 파일에 03/04/2026이 있습니다. 작성자가 일, 월, 연도 순으로 적었다면 4월 3일이고 월을 먼저 적었다면 3월 4일입니다. 두 날짜 모두 달력에 있어 변환 성공만으로는 어느 쪽인지 알 수 없습니다.

일이 먼저라는 계약을 확인한 뒤 pandas의 to_datetime에 format='%d/%m/%Y'를 지정하면 4월 3일로 읽습니다. 일자가 13 이상인 표본과 실제 예약 확인서를 대조하면 순서 점검에 도움이 됩니다.

31/04/2026처럼 달력에 없는 날짜는 errors='coerce'에서 날짜 결측값인 NaT가 됩니다. 누락 건수를 확인하고 원문을 남겨 수정할 근거를 보존합니다.

공급처마다 형식이 다르면 먼저 출처를 구분해 읽고, 변환을 마친 날짜 열을 같은 형식으로 합칩니다.
