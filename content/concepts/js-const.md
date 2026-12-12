---
{
  "id": "js-const",
  "name": "const 선언과 객체 변경",
  "aliases": [
    "JavaScript const",
    "상수 바인딩"
  ],
  "tags": [
    "JavaScript",
    "변수 선언"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바스크립트의 const는 이름을 초기값에 연결하고 그 이름에 다른 값을 다시 대입하지 못하게 합니다.",
  "summary": "목록을 다루는 코드에서는 기존 배열을 고치는 동작과 새 배열로 교체하는 동작을 구별해야 합니다.",
  "relations": [
    {
      "id": "variable-assignment",
      "type": "prerequisite"
    },
    {
      "id": "list-aliasing-copy",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Statements.const",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const",
      "checked": "2026-12-12",
      "scope": "상수의 재할당 제한과 참조하는 객체의 속성 변경"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "const state = {count: 1}일 때 state.count += 1과 state = {count: 2}는 각각 어떻게 될까요?",
    "answer": "앞 문장은 기존 객체의 속성을 2로 고칩니다. 뒤 문장은 state 자체에 새 객체를 대입하려 하므로 실패합니다."
  }
}
---

읽고 싶은 책을 등록하는 화면에서 const books = []로 빈 배열을 준비합니다. 한 권을 등록하면서 books.push("파도")를 실행해도 오류가 나지 않습니다. 배열 안의 항목 수는 늘지만 books는 처음 만든 배열을 계속 가리킵니다.

전체를 비우려는 코드가 books = []를 실행하면 TypeError가 납니다. 같은 모양으로 보이는 빈 배열도 새로 만들면 기존 배열과 별개의 객체이기 때문입니다.

다른 곳에서 이 배열을 함께 쓰고 있다면 기존 배열에 가한 변경이 그곳에도 보입니다. const가 붙어 있다는 사실만으로 전달받은 목록의 내용이 계속 같을 것이라고 판단할 수 없습니다.
