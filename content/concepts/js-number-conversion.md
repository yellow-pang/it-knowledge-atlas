---
{
  "id": "js-number-conversion",
  "name": "Number의 문자열 변환",
  "aliases": [
    "Number 함수",
    "JavaScript 숫자 변환"
  ],
  "tags": [
    "JavaScript",
    "수치 입력"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Number를 함수로 호출하면 입력값을 자바스크립트의 숫자 타입으로 변환합니다.",
  "summary": "공백만 있는 입력도 숫자 0으로 바뀌므로 입력 여부를 확인하는 시점이 중요합니다.",
  "relations": [
    {
      "id": "js-typeof",
      "type": "prerequisite"
    },
    {
      "id": "data-type-conversion",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Global Objects.Number",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number",
      "checked": "2026-12-12",
      "scope": "공백과 빈 문자열 처리 및 숫자로 해석할 수 없는 입력"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "상품 코드 \"0008\"과 \"8\"을 Number로 바꾼 뒤 서로 구별할 수 있을까요?",
    "answer": "둘 다 숫자 8이 됩니다. 앞자리 0으로 종류를 구별하는 코드라면 원래 문자열을 보존해야 합니다."
  }
}
---

달리기 기록을 입력할 때 완주하지 못한 사람의 기록은 비워 두고 출발과 동시에 멈춘 사람은 0초로 기록합니다. 모든 텍스트를 곧바로 Number에 넘기면 두 사람이 모두 0초로 집계됩니다.

문자열의 양끝 공백을 제거한 뒤 남은 글자가 있는지 먼저 살핍니다. 숫자 둘레의 공백은 변환 과정에서 무시되므로 Number(" 12.5 ")는 12.5입니다. 단위까지 적은 Number("12초")의 결과는 NaN입니다.

유한한 기록만 허용한다면 변환 결과가 유한한 수인지도 물어야 합니다. "Infinity"는 숫자로 변환할 수 있지만 실제 완주 시간으로 저장하기에는 맞지 않습니다.
