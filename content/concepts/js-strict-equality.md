---
{
  "id": "js-strict-equality",
  "name": "자바스크립트 일치 연산",
  "aliases": [
    "strict equality",
    "JavaScript ==="
  ],
  "tags": [
    "JavaScript",
    "값 비교"
  ],
  "domains": [
    "programming"
  ],
  "definition": "일치 연산자 ===는 서로 다른 타입의 값을 자동으로 바꾸지 않고 두 피연산자의 일치 여부를 구합니다.",
  "summary": "속성이 똑같아 보이는 두 객체도 어디에서 만들어졌는지에 따라 비교 결과가 달라집니다.",
  "relations": [
    {
      "id": "js-const",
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
      "title": "MDN JavaScript · Operators.Strict equality",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality",
      "checked": "2026-12-12",
      "scope": "타입 불일치와 객체 동일성 및 NaN의 일치 비교"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "a에 빈 배열을 넣고 b에 a를 대입했습니다. b에 한 항목을 추가한 뒤 a === b와 a === [1]은 어떻게 될까요?",
    "answer": "a와 b의 비교는 참입니다. 뒤에서 새로 쓴 [1]은 별도 배열이므로 a와 비교하면 거짓입니다."
  }
}
---

선택한 사물함 번호가 문자열 "7"이고 등록된 번호가 숫자 7입니다. "7" === 7은 거짓입니다. 번호를 숫자로 통일할지, 앞자리 0까지 구분하는 문자열로 통일할지 결정한 뒤 비교해야 합니다.

두 명단에 각각 {id: 7}이라는 객체를 새로 만들어 넣었다면 첫 항목끼리 ===로 비교해도 거짓입니다. 객체에서는 같은 대상을 가리킬 때만 참입니다. 사물함 번호의 일치가 궁금하면 각 객체의 id끼리 비교합니다.

숫자에도 주의할 값이 있습니다. 잘못된 수치 계산에 등장하는 NaN은 자기 자신과 비교해도 일치하지 않으므로 x === NaN으로 찾아낼 수 없습니다.
