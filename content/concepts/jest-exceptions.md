---
{
  "id": "jest-exceptions",
  "name": "동기 예외 검증",
  "aliases": [
    "toThrow"
  ],
  "tags": [
    "Jest"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "toThrow는 전달한 함수를 Jest가 호출하는 동안 동기적으로 예외가 발생하는지 확인합니다.",
  "summary": "검사하려는 작업을 함수로 감싸야 예외가 발생하는 시점을 도구가 제어할 수 있습니다. 어떤 오류를 기대하는지도 구체적으로 지정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "unit-test"
    },
    {
      "type": "related",
      "id": "jest-asynchronous"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Expect · Jest",
      "url": "https://jestjs.io/docs/expect",
      "checked": "2026-12-12",
      "scope": "함수 호출과 오류 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "숫자 범위를 검사하는 함수가 내부 오타 때문에 전혀 다른 예외를 냅니다. 단순 toThrow가 왜 통과할 수 있나요?",
    "answer": "예외의 발생 여부만 보기 때문입니다. 의도한 오류 유형이나 식별할 수 있는 조건을 지정해 구별합니다."
  }
}
---

수량이 음수일 때 RangeError를 던지는 함수가 있습니다. expect(check(-1))이라고 쓰면 expect에 인수를 넘기기 위해 먼저 check가 실행됩니다. 예외는 검사가 시작되기 전에 밖으로 나갑니다.

expect(() => check(-1)).toThrow(RangeError)처럼 호출을 미루면 도구가 그 함수를 실행하면서 오류 종류를 확인합니다. 정상 범위의 입력도 별도 예로 확인합니다.

어떤 오류든 나기만 하면 통과하도록 두면 잘못된 함수 이름 때문에 발생한 TypeError도 성공으로 볼 수 있습니다. 반면 오류 문구의 띄어쓰기까지 고정할 필요가 있는지는 사용자에게 약속한 내용에 따라 정합니다.
