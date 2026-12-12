---
{
  "id": "csv-index-export",
  "name": "CSV 내보내기와 행 인덱스",
  "aliases": [
    "CSV Index Export",
    "to_csv"
  ],
  "tags": [
    "CSV",
    "pandas"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "CSV를 내보낼 때 인덱스 옵션은 표의 행을 구별하는 이름도 파일의 한 열로 기록할지 정합니다.",
  "summary": "기계적으로 붙은 행 번호와 실제 업무 키를 구분합니다. 다음 도구가 필요한 값을 행 이름으로만 보관했다면 파일에서 잃지 않도록 해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "csv-column-types"
    },
    {
      "type": "related",
      "id": "primary-key"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.DataFrame.to_csv.html",
      "title": "pandas · DataFrame.to_csv",
      "scope": "to_csv의 index와 index_label로 행 이름과 열 이름 내보내기",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "월별 통계표의 월은 행 인덱스에만 있고 열에는 방문자 수만 있습니다. 그래프 담당자가 달을 구분하려면 어떻게 전달할까요?",
    "answer": "월 인덱스를 월이라는 이름으로 함께 내보내거나 먼저 일반 열로 옮깁니다. 다시 읽었을 때 월과 방문자 수가 짝을 이루는지 확인합니다."
  }
}
---

주문 번호와 금액이 들어 있는 표를 내보냈는데 다시 읽어 보니 맨 앞에 이름 없는 숫자 열이 생겼습니다. 0, 1, 2가 적힌 열은 원래 표를 만들 때 자동으로 붙은 행 번호입니다.

pandas의 to_csv는 기본 설정에서 행 인덱스도 함께 기록합니다. 주문 번호가 이미 일반 열에 있고 자동 번호가 필요 없다면 index=False로 내보내 두 열만 남깁니다.

반대로 주문 번호를 인덱스로 옮기고 일반 열에서는 지웠다면 같은 설정으로 번호가 사라집니다. 이때는 인덱스도 쓰고 index_label로 이름을 붙이면 수신자가 어느 열이 주문 번호인지 알 수 있습니다.

보내기 전에는 수신 쪽과 같은 설정으로 다시 읽어 열 이름과 개수, 대표 주문 번호가 보존됐는지 확인합니다.
