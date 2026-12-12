---
{
  "id": "js-array-filter",
  "name": "조건으로 배열 항목 고르기",
  "aliases": [
    "Array.prototype.filter",
    "자바스크립트 배열 필터"
  ],
  "tags": [
    "JavaScript",
    "배열 선택"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바스크립트 배열의 filter는 검사 함수를 통과한 항목을 원래 순서대로 모아 새 배열을 만듭니다.",
  "summary": "검사 함수가 내놓은 값은 포함 여부만 결정하고 결과에는 검사한 대상이 들어갑니다.",
  "relations": [
    {
      "id": "js-array-map",
      "type": "prerequisite"
    },
    {
      "id": "js-object-spread",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Array.filter",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter",
      "checked": "2026-12-12",
      "scope": "판정 함수의 참·거짓에 따른 원래 항목 선택과 얕은 복사"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "[0, 1, 2]에서 filter(n => n)과 filter(n => n >= 0)은 각각 어떤 값을 남길까요?",
    "answer": "앞은 0을 거짓으로 평가해 [1, 2]만 남깁니다. 뒤는 0도 조건을 만족해 세 값을 모두 남깁니다."
  }
}
---

학교 매점에서 남은 수량이 [0, 4, 1, 0]인 상품 중 판매 가능한 것만 확인합니다. stock.filter(n => n > 0)은 거짓, 참, 참, 거짓으로 판정한 뒤 [4, 1]을 내줍니다.

같은 판정을 map에 주면 참과 거짓 네 개를 담은 배열을 얻습니다. filter에서는 통과한 값만 모이므로 두 번째 상품이 새 배열에서는 처음으로 옵니다. 결과의 위치를 원래 상품 번호로 쓰면 대응이 어긋납니다.

상품 객체를 걸러 냈을 때는 안에 있는 객체까지 복제되지 않습니다. 필터 결과의 첫 상품에서 가격을 수정하면 원래 상품을 통해 읽어도 값이 바뀝니다. 편집본이 필요하다면 객체를 따로 복사합니다.
