---
{
  "id": "series-extract",
  "name": "문자열에서 열 추출하기",
  "aliases": [
    "Series.str.extract",
    "문자열 캡처 그룹"
  ],
  "tags": [
    "pandas",
    "데이터 정제"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "문자열 열 추출은 글자가 나타나는 규칙을 패턴으로 적고 필요한 부분을 묶어 각각 새 열로 꺼내는 변환입니다.",
  "summary": "한 칸에 지역 코드와 일련번호가 함께 있을 때 각 부분을 독립된 열로 만들 수 있습니다. 규칙을 벗어난 줄도 따로 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "csv-column-types"
    },
    {
      "type": "related",
      "id": "sql-join"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.Series.str.extract.html",
      "title": "pandas · Series.str.extract",
      "scope": "str.extract에서 첫 일치의 그룹별 열 생성과 불일치 시 결측 처리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "파일명에서 연도와 월을 두 열로 꺼냈더니 월 열에 19가 있습니다. 두 자리 숫자 패턴이 성공했는데 무엇이 빠졌을까요?",
    "answer": "형식만 검사해 유효한 월의 범위를 확인하지 못했습니다. 월이 1부터 12 사이인지 검사하거나 날짜로 변환해 유효성을 확인합니다."
  }
}
---

택배 접수표의 코드 AB-007에서 앞의 두 글자는 지역이고 뒤의 세 자리는 지역 안에서 부여한 번호입니다. 지역별로 물량을 세려면 지역 부분을 분리해야 합니다.

pandas의 문자열 열에 str.extract('^([A-Z]{2})-([0-9]{3})$')를 적용해 봅니다. 첫 괄호는 영문 대문자 두 글자, 둘째 괄호는 숫자 세 글자를 묶습니다. 두 열에 AB와 007이 기록되고 가운데 붙임표는 제외됩니다.

한 줄짜리 코드의 시작과 끝을 표시해 두었으므로 AB-007X는 형식에 맞지 않아 결과 열이 모두 결측이 됩니다. 형식이 틀린 값을 발견할 수 있도록 원본 코드를 함께 보관합니다.

패턴에서 경계를 빼면 긴 문장 중간의 코드도 잡을 수 있습니다. 한 입력에서 첫 번째 일치만 꺼내므로 본문에 여러 코드가 있을 때는 전체를 찾는 방법을 따로 선택합니다.
