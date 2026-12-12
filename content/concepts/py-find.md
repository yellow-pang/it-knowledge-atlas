---
{
  "id": "py-find",
  "name": "부분 문자열의 첫 위치",
  "aliases": [
    "str.find",
    "문자열 검색"
  ],
  "tags": [
    "Python",
    "검색 실패"
  ],
  "domains": [
    "programming"
  ],
  "definition": "파이썬의 find는 원문에서 찾는 문자열이 처음 시작하는 위치를 돌려주며 찾지 못하면 -1을 돌려줍니다.",
  "summary": "첫 글자에서 찾으면 0입니다. 반환값을 그대로 참과 거짓으로 읽으면 맨 앞에서 찾은 경우와 못 찾은 경우를 거꾸로 판단하기 쉽습니다.",
  "relations": [
    {
      "id": "py-slice",
      "type": "prerequisite"
    },
    {
      "id": "linear-search",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Built-in Types",
      "url": "https://docs.python.org/3/library/stdtypes.html",
      "checked": "2026-12-12",
      "scope": "str.find의 시작 위치, 첫 일치와 실패 표시 -1"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "\"도서도\"에서 find(\"도\"), find(\"도\", 1), find(\"책\")의 결과를 순서대로 적어 보세요. 어느 결과가 검색 실패인가요?",
    "answer": "0, 2, -1입니다. 위치 1부터 찾으면 마지막 도에 해당하는 원문 위치 2가 나옵니다. 실패는 -1뿐입니다."
  }
}
---

상품명 "사과 한 상자"에서 사과가 나타나는 곳에 표시를 넣으려고 합니다. name.find("사과")의 결과는 0입니다. 문자열 위치는 첫 글자부터 0, 1, 2로 셉니다.

표시를 넣기 전에 위치가 0 이상인지 검사합니다. "배"를 넣으면 -1이므로 표시를 생략합니다. 이 검사를 건너뛰고 -1을 위치로 사용하면 엉뚱하게도 마지막 글자를 가리킵니다.

같은 단어가 두 번 나타날 수도 있습니다. "톡톡"에서 첫 "톡"은 0에 있습니다. 이 위치에 1을 더해 find("톡", 1)처럼 시작점을 정하면 두 번째 "톡"의 위치 1을 얻습니다.
