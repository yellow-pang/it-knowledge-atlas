---
{
  "id": "py-casefold",
  "name": "대소문자를 무시한 문자열 비교",
  "aliases": [
    "str.casefold",
    "케이스 폴딩"
  ],
  "tags": [
    "Python",
    "문자열 비교"
  ],
  "domains": [
    "programming"
  ],
  "definition": "케이스 폴딩은 문자마다 다른 대소문자 표현을 비교하기 좋은 공통 형태로 바꾸는 처리입니다.",
  "summary": "파이썬의 casefold는 단순히 소문자로 바꾸는 것보다 폭넓게 문자를 변환합니다. 검색에 쓸 값과 화면에 보여 줄 원래 표기를 함께 관리하면 좋습니다.",
  "relations": [
    {
      "id": "py-strip",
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
      "title": "Python 3 · Built-in Types",
      "url": "https://docs.python.org/3/library/stdtypes.html",
      "checked": "2026-12-12",
      "scope": "str.casefold의 대소문자 없는 비교와 독일어 ß 변환"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "아이디 \"WEISS\"와 \"weiß\"를 casefold로 비교하면 어떻게 되나요? 글자 수를 검사하는 규칙에서 왜 변환 시점을 정해야 하나요?",
    "answer": "둘 다 \"weiss\"가 됩니다. 두 번째 원문은 네 글자이지만 변환 결과는 다섯 글자이므로 길이 제한을 언제 적용하는지에 따라 판정이 달라질 수 있습니다."
  }
}
---

예약 명단에서 영문 이름 "Mina"를 찾습니다. 검색창에 "MINA"를 적어도 찾으려면 명단과 입력 양쪽에 casefold()를 적용해 "mina"끼리 비교할 수 있습니다.

독일어 "Straße"와 "STRASSE"를 두고 같은 실험을 해 봅시다. lower()를 적용하면 앞쪽에는 ß가 남고 뒤쪽에는 ss가 있어 다릅니다. casefold()는 앞쪽의 ß도 ss로 바꿔 두 결과가 모두 "strasse"가 됩니다.

한 문자가 두 문자로 바뀌면 결과 길이도 달라집니다. 변환한 문자열에서 찾은 위치로 원문을 자르면 표시가 어긋날 수 있습니다. 비교와 화면 강조를 분리해 확인합니다.
