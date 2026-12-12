---
{
  "id": "js-string-length",
  "name": "자바스크립트 문자열 길이 단위",
  "aliases": [
    "UTF-16 코드 단위",
    "JavaScript String.length"
  ],
  "tags": [
    "JavaScript",
    "유니코드"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바스크립트 문자열의 length는 문자열을 표현하는 UTF-16 코드 단위의 개수입니다.",
  "summary": "한 기호가 코드 단위 두 개를 차지하면 화면에서 센 개수와 length의 결과가 달라집니다.",
  "relations": [
    {
      "id": "js-typeof",
      "type": "prerequisite"
    },
    {
      "id": "ordered-list",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · String.length",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length",
      "checked": "2026-12-12",
      "scope": "UTF-16 코드 단위의 길이와 문자열 이터레이터의 코드 포인트 순회"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "\"A🌙B\"에서 length와 문자열을 펼친 배열의 길이는 각각 얼마인가요?",
    "answer": "코드 단위는 1개와 2개와 1개로 총 4개입니다. 순회하며 얻는 코드 포인트는 세 개입니다."
  }
}
---

별명 "별🌙"을 입력했습니다. 한글 음절 별은 UTF-16 코드 단위 하나, 초승달 기호는 두 개를 차지합니다. 따라서 문자열의 length는 3입니다. 두 글자 제한을 단순히 length <= 2로 구현하면 이 별명이 거절됩니다.

[...name]처럼 문자열을 펼치면 이 예에서 "별"과 "🌙" 두 항목을 얻습니다. 문자열을 순회하는 과정은 서로 짝이 맞는 코드 단위 둘을 한 코드 포인트로 읽기 때문입니다.

그렇다고 코드 포인트 수가 언제나 눈에 보이는 글자 수가 되지는 않습니다. 한 글자처럼 보이는 문자와 결합 부호가 별개 코드 포인트로 구성될 수도 있습니다. 글자 수 제한을 설명할 때는 어떤 단위로 세는지 먼저 정합니다.
