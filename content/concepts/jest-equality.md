---
{
  "id": "jest-equality",
  "name": "동일 참조와 구조 비교",
  "aliases": [
    "toBe",
    "toEqual"
  ],
  "tags": [
    "Jest"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "Jest의 toBe는 Object.is 기준으로 값을 비교하고 toEqual은 객체의 내용을 재귀적으로 비교합니다.",
  "summary": "같은 객체를 돌려줘야 하는지 같은 내용만 필요할지에 따라 검사법이 달라집니다. 속성의 존재까지 엄밀하게 따질 때는 toStrictEqual도 검토합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "unit-test"
    },
    {
      "type": "related",
      "id": "js-strict-equality"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Expect · Jest",
      "url": "https://jestjs.io/docs/expect",
      "checked": "2026-12-12",
      "scope": "동일성, 깊은 비교와 엄격한 비교"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "캐시가 저장한 객체를 복사하지 않고 그대로 주는지 검사합니다. 값이 같은지만 비교하면 왜 부족할까요?",
    "answer": "동일한 내용의 새 객체도 내용 비교를 통과합니다. 같은 인스턴스가 필요한 경우 toBe로 참조의 동일성을 검사합니다."
  }
}
---

주문 복사 함수에 상품 번호 7인 객체를 넣었습니다. 결과도 번호가 7이어서 내용 검사는 통과합니다. 원본을 그대로 돌려줘도 이 검사만으로는 알아내지 못합니다.

독립된 객체를 만들기로 했다면 expect(copy).toEqual(original)로 내용을 확인하고 expect(copy).not.toBe(original)로 바깥 객체가 다른지도 확인합니다.

안에 품목 배열이 있다면 바깥 객체만 달라도 배열은 공유할 수 있습니다. 복사본을 고쳐도 원본이 유지되어야 한다면 실제로 복사본의 수량을 바꾸고 원래 수량을 읽는 검사까지 있어야 그 약속을 확인할 수 있습니다.
