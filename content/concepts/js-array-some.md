---
{
  "id": "js-array-some",
  "name": "배열에서 하나라도 맞는지 검사하기",
  "aliases": [
    "Array.prototype.some",
    "자바스크립트 존재 검사"
  ],
  "tags": [
    "JavaScript",
    "배열 탐색"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바스크립트 배열의 some은 조건을 통과하는 항목이 하나라도 있으면 참을 반환합니다.",
  "summary": "어느 항목인지 몰라도 다음 동작을 결정할 수 있다면 일치 여부만 검사해도 충분합니다.",
  "relations": [
    {
      "id": "js-array-find",
      "type": "prerequisite"
    },
    {
      "id": "short-circuit-evaluation",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Array.some",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some",
      "checked": "2026-12-12",
      "scope": "하나 이상의 일치에 대한 판정과 조기 종료 및 빈 배열 결과"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "[4, 0, 3]에 some(n => n === 0)을 쓰면 0이 거짓으로 취급돼 실패할까요?",
    "answer": "두 번째 검사에서 0 === 0이 참입니다. some은 검사 결과를 사용하므로 참을 반환합니다."
  }
}
---

주문한 품목 중 냉장품이 하나라도 있으면 보냉 상자를 준비합니다. 품목의 보관 방식이 ["상온", "냉장", "냉장"]인 배열 kinds에 some(k => k === "냉장")을 적용합니다.

첫 검사는 실패하지만 두 번째가 성공해 참을 돌려줍니다. 세 번째 품목을 확인해도 이미 필요한 상자 종류가 바뀌지 않으므로 검사 함수는 두 번만 실행됩니다.

이 함수 안에서 냉장품 수까지 세면 실제 두 품목 중 하나만 셉니다. 전체 수가 필요하면 끝까지 순회해야 합니다. 빈 주문이라면 조건을 통과할 품목이 없으므로 some의 결과는 거짓입니다.
