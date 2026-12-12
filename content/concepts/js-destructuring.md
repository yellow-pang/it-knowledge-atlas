---
{
  "id": "js-destructuring",
  "name": "객체 구조 분해와 기본값",
  "aliases": [
    "Object destructuring",
    "객체 비구조화 할당"
  ],
  "tags": [
    "JavaScript",
    "객체 속성"
  ],
  "domains": [
    "programming"
  ],
  "definition": "객체 구조 분해는 객체의 속성 이름을 지정해 그 값을 개별 변수에 대입하는 문법입니다.",
  "summary": "속성이 없을 때 쓰는 기본값과 속성을 받아 둘 변수 이름을 한 자리에서 지정할 수 있습니다.",
  "relations": [
    {
      "id": "js-const",
      "type": "prerequisite"
    },
    {
      "id": "js-nullish",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Operators.Destructuring",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring",
      "checked": "2026-12-12",
      "scope": "속성 이름으로 변수 연결하기와 구조 분해 기본값의 적용 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "const {x: left = 4} = {x: 0}을 실행하면 left와 새 변수 x 중 무엇이 생길까요?",
    "answer": "값이 0인 left만 선언됩니다. x는 속성을 찾는 이름이며 값이 0이므로 기본값도 쓰지 않습니다."
  }
}
---

도서 정보에 title과 pages가 있습니다. 이미 화면 제목에 title을 쓰는 중이어서 도서 제목은 다른 변수로 받고 싶습니다. const {title: bookTitle, pages = 0} = book이라고 적습니다.

콜론 앞의 title은 원본에서 찾을 속성이고 뒤의 bookTitle은 현재 코드에서 쓸 이름입니다. 책 제목이 "강"이면 bookTitle에서 "강"을 읽습니다. book에 bookTitle이라는 새 속성이 생기지는 않습니다.

페이지 수가 빠져 있거나 undefined라면 pages에는 0이 들어갑니다. 페이지 수가 정해지지 않았다는 뜻으로 null을 명시했다면 그 값은 유지됩니다. 두 경우 모두 0이어야 한다면 읽어 온 뒤 ??를 적용할 수 있습니다.
