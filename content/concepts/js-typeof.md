---
{
  "id": "js-typeof",
  "name": "typeof의 결과와 값의 구분",
  "aliases": [
    "JavaScript typeof",
    "타입 문자열"
  ],
  "tags": [
    "JavaScript",
    "자료형"
  ],
  "domains": [
    "programming"
  ],
  "definition": "typeof는 자바스크립트 표현식의 값이 속하는 타입을 문자열로 알려 주는 연산자입니다.",
  "summary": "목록인지 확인하려는 코드에서는 typeof 결과가 같아도 값을 한 번 더 구분해야 합니다.",
  "relations": [
    {
      "id": "js-strict-equality",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Operators.typeof",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof",
      "checked": "2026-12-12",
      "scope": "typeof가 반환하는 문자열과 null과 배열의 처리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "빈 배열과 빈 객체에서 typeof와 Array.isArray의 결과는 각각 무엇인가요?",
    "answer": "둘 다 typeof 결과는 \"object\"입니다. Array.isArray는 빈 배열에서만 참입니다."
  },
  "comparisonTable": {
    "caption": "값을 분류하는 두 기준",
    "columns": [
      "입력",
      "typeof 결과",
      "Array.isArray 결과"
    ],
    "rows": [
      [
        "null",
        "object",
        "거짓"
      ],
      [
        "[]",
        "object",
        "참"
      ],
      [
        "{}",
        "object",
        "거짓"
      ]
    ]
  }
}
---

검색 결과가 한 건일 때는 객체, 여러 건일 때는 배열, 아직 받지 못했을 때는 null로 저장된 프로그램을 살펴봅시다. typeof result가 "object"인지 묻는 검사로는 세 상황이 모두 같은 길로 들어갑니다.

먼저 result === null로 미수신 상태를 가릅니다. 나머지 중에서 Array.isArray(result)가 참인 경우에만 항목 수를 읽고 반복합니다. 처음에 가정한 세 형태 외에도 입력이 올 수 있다면 별도로 검증해야 합니다.

typeof가 "number"라 해도 유효한 수량이라는 뜻은 아닙니다. NaN도 이 문자열을 돌려줍니다. 타입으로 알 수 있는 사실과 업무에서 정한 값의 조건을 나누어 보세요.
