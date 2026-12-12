---
{
  "id": "csv-column-types",
  "name": "가져올 열의 자료형 지정",
  "aliases": [
    "CSV dtype",
    "자료형 명시"
  ],
  "tags": [
    "CSV",
    "pandas"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "열별 자료형 지정은 파일을 읽기 전에 각 열을 어떤 종류의 값으로 해석할지 정하는 방법입니다.",
  "summary": "숫자로만 구성된 식별자도 글자의 개수와 순서가 중요할 수 있습니다. 앞자리 0을 유지하려면 처음 읽는 단계부터 문자열로 처리합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "csv-quoting"
    },
    {
      "type": "related",
      "id": "primary-key"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.read_csv.html",
      "title": "pandas · read_csv",
      "scope": "read_csv의 열별 dtype 지정과 문자 보존",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "계속 정수만 들어오던 제품 번호에 다음 달부터 A12가 추가됩니다. 월별 추론에 맡기면 어떤 문제가 생길 수 있을까요?",
    "answer": "월마다 제품 번호의 자료형이 달라져 결합할 때 같은 번호가 짝을 이루지 못할 수 있습니다. 식별자 열을 일관되게 문자열로 읽는 규칙을 정합니다."
  }
}
---

서로 다른 창고의 선반 코드가 007과 7입니다. 전산 시스템은 코드 전체가 같을 때만 같은 선반으로 취급합니다. 파일에 마침 숫자처럼 보이는 코드만 있으면 두 값을 모두 정수 7로 읽을 수 있습니다.

pandas의 read_csv에서 dtype={'shelf':'string'}을 지정하면 선반 열은 글자 그대로 읽고 수량 열은 따로 숫자로 다룰 수 있습니다. 열마다 허용하는 값과 의미를 먼저 나누는 이유입니다.

한 번 숫자로 합쳐진 뒤에는 문자열로 바꿔도 원래 0이 몇 개였는지 알 수 없습니다. 무조건 세 자리로 맞추면 이번에는 원래 7이던 선반의 이름이 바뀝니다.

가져온 뒤에는 대표 코드 몇 개의 길이와 서로 다른 코드의 개수를 원본과 비교합니다. 빈칸을 처리하는 규칙도 별도로 점검합니다.
