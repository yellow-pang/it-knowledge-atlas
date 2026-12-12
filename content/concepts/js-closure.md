---
{
  "id": "js-closure",
  "name": "자바스크립트 클로저",
  "aliases": [
    "JavaScript closure",
    "어휘적 환경"
  ],
  "tags": [
    "JavaScript",
    "함수 범위"
  ],
  "domains": [
    "programming"
  ],
  "definition": "클로저는 함수와 그 함수가 만들어진 곳의 바깥 변수를 참조할 수 있는 환경의 조합입니다.",
  "summary": "함수를 만든 호출이 끝나도 반환된 함수를 통해 같은 변수의 값을 읽고 바꿀 수 있습니다.",
  "relations": [
    {
      "id": "local-variable-scope",
      "type": "prerequisite"
    },
    {
      "id": "function-parameters-return",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Guide.Closures",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures",
      "checked": "2026-12-12",
      "scope": "함수가 선언된 환경의 변수 참조와 함수 호출별 독립 환경"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "바깥 변수 rate가 2일 때 x => x * rate를 만들고 rate를 5로 바꾼 다음 이 함수에 3을 넣으면 얼마일까요?",
    "answer": "같은 rate 변수를 호출할 때 읽으므로 3에 5를 곱한 15입니다."
  }
}
---

창구마다 1번부터 시작하는 번호표를 발급합니다. makeCounter 함수는 실행할 때마다 let n = 0을 선언하고 () => ++n이라는 함수를 반환합니다. 이 안쪽 함수는 n을 하나 늘린 뒤 새 값을 돌려줍니다.

첫 번째 창구가 makeCounter()에서 받은 함수를 a라고 합시다. a()를 두 번 호출하면 1과 2가 나옵니다. 함수가 만들어진 순간의 숫자 0만 복사해 두었다면 두 번 모두 1이었을 것입니다.

두 번째 창구에서 makeCounter()를 새로 부르면 별도의 n이 생겨 발급 번호가 1에서 시작합니다. 대신 첫 창구의 a를 그대로 받아 쓴다면 같은 변수에 접근하므로 다음 번호는 3이 됩니다.
