---
{
  "id": "py-slice",
  "name": "문자열 슬라이스와 경계",
  "aliases": [
    "파이썬 슬라이싱",
    "str slice"
  ],
  "tags": [
    "Python",
    "부분 문자열"
  ],
  "domains": [
    "programming"
  ],
  "definition": "슬라이스는 순서가 있는 자료에서 두 경계 사이의 항목을 뽑는 표현입니다.",
  "summary": "문자열의 첫 위치는 0입니다. 파이썬에서 s[a:b]는 a부터 b 직전까지 읽으므로 바로 뒤 구간을 b에서 시작해도 두 구간이 겹치지 않습니다.",
  "relations": [
    {
      "id": "ordered-list",
      "type": "prerequisite"
    },
    {
      "id": "unicode",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · An Informal Introduction to Python",
      "url": "https://docs.python.org/3/tutorial/introduction.html",
      "checked": "2026-12-12",
      "scope": "문자열의 위치 번호, 음수 인덱스와 구간 끝의 제외"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "s가 \"서울강남점\"입니다. s[2:4]와 s[-1:]은 무엇이며 s[:2]와 s[2:]를 이으면 원래 문자열이 되는 이유는 무엇인가요?",
    "answer": "각각 \"강남\"과 \"점\"입니다. 앞 조각은 위치 2 직전에서 끝나고 뒤 조각은 2에서 시작해 겹치거나 빠지는 글자가 없습니다."
  }
}
---

도서관이 자료 번호를 연도 네 자리와 일련번호 세 자리로 표시합니다. 번호를 정수로 바꾸면 일련번호 맨 앞의 0을 잃을 수 있어 문자열로 다룹니다.

s = "2026007"에서 s[:4]는 처음부터 위치 4 앞까지인 "2026"입니다. s[4:]는 위치 4부터 끝까지인 "007"입니다. 뒤에서 세 자리를 셀 때는 s[-3:]으로도 같은 결과를 얻습니다.

짧은 번호 "26"에 같은 처리를 하면 s[4:]는 빈 문자열입니다. 없는 위치 하나를 직접 읽는 s[4]는 오류가 나지만 슬라이스는 범위를 조절합니다. 결과를 얻었다는 이유만으로 일곱 자리 형식이라고 판단할 수는 없습니다.
