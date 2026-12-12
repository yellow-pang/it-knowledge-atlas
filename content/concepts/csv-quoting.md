---
{
  "id": "csv-quoting",
  "name": "CSV의 따옴표와 구분자",
  "aliases": [
    "CSV Quoting",
    "필드 인용"
  ],
  "tags": [
    "CSV",
    "파일 읽기",
    "데이터 엔지니어링"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "CSV의 인용 규칙은 값 안에 들어 있는 구분자나 줄바꿈을 필드의 경계와 구별하는 약속입니다.",
  "summary": "한 줄에 있는 쉼표 수만 세면 주소나 상품명에 든 쉼표를 놓칩니다. 저장할 때와 읽을 때 구분자, 인용 문자, 따옴표를 겹쳐 적는 방식을 맞춥니다.",
  "relations": [
    {
      "type": "related",
      "id": "database-table"
    },
    {
      "type": "related",
      "id": "csv-column-types"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.read_csv.html",
      "title": "pandas · read_csv",
      "scope": "CSV 필드 경계를 정하는 sep와 quotechar",
      "checked": "2026-12-12"
    },
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.DataFrame.to_csv.html",
      "title": "pandas · DataFrame.to_csv",
      "scope": "인용 문자와 doublequote에 따른 출력 규칙",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "민원 본문에 줄바꿈이 허용되어 있습니다. 파일의 물리적인 줄 수에서 제목 한 줄을 빼면 접수 건수를 알 수 있을까요?",
    "answer": "인용된 본문이 여러 줄을 차지할 수 있습니다. 파일의 인용 규칙을 따르는 CSV 판독기로 레코드를 구분해 세어야 합니다."
  }
}
---

가게 번호, 상호, 판매량을 차례로 담는 파일에 7,"사과, 배",12가 있습니다. 눈에 보이는 쉼표는 세 개지만 상호 안의 쉼표 하나는 이름의 일부입니다.

쉼표를 만날 때마다 문자열을 자르면 상호가 두 조각으로 나뉩니다. pandas의 read_csv는 기본적으로 큰따옴표로 감싼 부분에서 쉼표가 나와도 같은 필드 안에 둡니다. 이렇게 읽은 상호는 사과, 배입니다.

필드 안에 실제 큰따옴표가 들어간다면 보통 큰따옴표를 두 번 연달아 적습니다. 다른 방식으로 저장한 파일이라면 내보낸 쪽의 규칙을 먼저 확인합니다.

가져오기 시험에는 평범한 이름 외에 쉼표와 줄바꿈을 포함한 이름도 넣습니다. 열 수와 원래 값이 모두 맞는지 비교해야 조용히 잘못 잘린 경우를 찾을 수 있습니다.
