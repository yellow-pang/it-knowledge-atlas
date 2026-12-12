---
{
  "id": "js-regexp-capture",
  "name": "정규식 캡처 그룹",
  "aliases": [
    "정규 표현식 캡처",
    "JavaScript capturing group"
  ],
  "tags": [
    "JavaScript",
    "문자열 추출"
  ],
  "domains": [
    "programming"
  ],
  "definition": "정규식의 캡처 그룹은 괄호로 표시한 부분 패턴에 맞는 문자열을 나중에 꺼내 쓸 수 있도록 기록합니다.",
  "summary": "문자열 전체가 형식에 맞는지 확인하면서 각 부분을 다른 값으로 분리할 수 있습니다.",
  "relations": [
    {
      "id": "js-array-find",
      "type": "prerequisite"
    },
    {
      "id": "js-destructuring",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Regular expressions.Capturing group",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Capturing_group",
      "checked": "2026-12-12",
      "scope": "캡처 그룹 번호와 전체 일치 값 및 선택적 그룹의 결과"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "/^(A)(B)?(C)$/의 exec에 \"AC\"를 넘기면 두 번째와 세 번째 그룹은 무엇인가요?",
    "answer": "생략이 허용된 B에 일치한 값이 없어 두 번째 그룹은 undefined입니다. 세 번째는 원래 번호를 유지하며 \"C\"입니다."
  }
}
---

상품 번호 "AB-407"에서 영문 분류와 숫자 부분을 나눠 인쇄합니다. 자바스크립트에서 /^([A-Z]+)-([0-9]+)$/에 exec("AB-407")을 호출해 결과를 받습니다.

결과 배열의 0번은 전체 일치 값인 "AB-407"입니다. 1번은 첫 괄호에서 찾은 "AB", 2번은 두 번째 괄호에서 찾은 "407"입니다. 숫자 모양과 일치해도 꺼낸 값의 타입은 문자열입니다.

패턴에서 한 부분을 선택 사항으로 두면 전체가 일치해도 그 그룹이 사용되지 않을 수 있습니다. 해당 번호에는 undefined가 들어갑니다. 앞에 새 캡처 괄호를 추가하면 기존 번호가 밀릴 수 있어 값을 읽는 쪽도 함께 살핍니다.
