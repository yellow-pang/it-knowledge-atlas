---
{
  "id": "json-lines",
  "name": "한 줄에 한 값을 담는 JSON Lines",
  "aliases": [
    "JSONL",
    "JSON Lines"
  ],
  "tags": [
    "로그",
    "JSON"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "JSON Lines는 줄마다 완전한 JSON 값 하나를 적어 연속된 레코드를 저장하는 형식입니다.",
  "summary": "각 줄에 같은 종류의 사건을 객체 하나로 적으면 파일 끝에 새 사건을 이어 붙이기 쉽습니다. 여러 줄로 보기 좋게 펼쳐 쓴 일반 JSON과 구분해 읽어야 합니다.",
  "relations": [
    {
      "type": "related",
      "id": "csv-quoting"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://jsonlines.org/",
      "title": "JSON Lines",
      "scope": "한 줄에 유효한 JSON 값 하나를 넣는 파일 규칙",
      "checked": "2026-12-12"
    },
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.read_json.html",
      "title": "pandas · read_json",
      "scope": "read_json의 lines 옵션과 줄 단위 JSON 입력",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "센서 객체 열 개를 대괄호 안에 넣어 한 줄에 써 두었습니다. 줄 단위로 읽으면 한 줄이 센서 한 대라는 가정이 맞을까요?",
    "answer": "한 줄 전체가 배열 한 개입니다. 객체 열 개를 레코드로 받으려면 배열 구조에 맞게 읽거나 객체를 한 줄씩 따로 기록해야 합니다."
  }
}
---

앱에서 화면을 열 때마다 사용자와 화면 이름을 기록합니다. 첫 줄에 {"user":1,"page":"home"}이 있고 다음 줄에 {"user":2,"page":"help"}가 이어집니다.

각 줄은 독립적으로 읽을 수 있는 객체입니다. 파일 전체를 감싸는 대괄호나 두 객체 사이의 쉼표는 없습니다. pandas의 read_json에서 lines=True를 주면 이 예시의 두 줄을 두 행으로 읽습니다.

반면 객체 하나를 여러 줄로 들여쓴 파일에 같은 옵션을 적용하면 첫 줄에는 여는 중괄호만 남을 수 있습니다. 한 줄씩 읽을 때 완전한 값이 되지 않습니다.

실제 수집에서는 첫 줄만 보고 형식을 확정하지 말고 연속한 몇 줄을 살펴봅니다. 줄마다 일부 속성이 빠질 수 있으므로 표로 만든 뒤 필수 열의 누락도 확인합니다.
