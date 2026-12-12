---
{
  "id": "py-replace",
  "name": "문자열 치환과 횟수 제한",
  "aliases": [
    "str.replace",
    "문자열 바꾸기"
  ],
  "tags": [
    "Python",
    "문구 변경"
  ],
  "domains": [
    "programming"
  ],
  "definition": "문자열 치환은 원문에서 특정한 문자열과 일치하는 부분을 찾아 다른 문자열로 바꾼 결과를 만드는 연산입니다.",
  "summary": "파이썬의 replace는 기본적으로 겹치지 않는 일치 부분을 모두 바꿉니다. 앞에서 몇 번만 바꿀지 정할 수도 있습니다.",
  "relations": [
    {
      "id": "py-find",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Built-in Types",
      "url": "https://docs.python.org/3/library/stdtypes.html",
      "checked": "2026-12-12",
      "scope": "str.replace의 횟수 제한과 원문 보존"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "문자열 \"aaaaa\"에서 replace(\"aa\", \"X\")와 replace(\"aa\", \"X\", 1)의 결과는 각각 무엇인가요?",
    "answer": "\"XXa\"와 \"Xaaa\"입니다. 앞에서 두 글자를 한 번에 소비해 이미 쓴 a를 다시 세지 않습니다. 한 번만 허용하면 뒤의 세 글자가 그대로 남습니다."
  }
}
---

책 코드 "IT-2026-02"에서 분야와 나머지 정보를 분리해 "IT/2026-02"로 출력하려 합니다. 연도와 월 사이의 붙임표는 남겨 두어야 합니다.

code.replace("-", "/")는 두 곳 모두 바꿔 "IT/2026/02"를 만듭니다. 세 번째 인수를 1로 지정한 code.replace("-", "/", 1)은 첫 붙임표에서만 교체를 수행합니다.

이 호출이 끝나도 code에는 이전 코드가 남습니다. 화면에는 반환된 결과를 쓰고 원문을 보관할 수 있습니다. 다만 앞에 붙임표가 하나 더 붙은 자료라면 교체 위치도 달라지므로 형식이 맞는지 먼저 확인합니다.
