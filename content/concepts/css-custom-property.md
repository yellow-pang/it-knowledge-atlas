---
{
  "id": "css-custom-property",
  "name": "CSS 사용자 지정 속성",
  "aliases": [
    "Custom Property"
  ],
  "tags": [
    "CSS"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "CSS 사용자 지정 속성은 두 개의 하이픈으로 시작하는 이름에 값을 두고 var 함수로 여러 선언에서 참조하는 속성입니다.",
  "summary": "페이지 전체의 기본 색을 한 곳에 두고 특정 영역에서만 바꿀 수 있습니다. 값이 없는 경우와 참조한 값의 종류가 맞지 않는 경우를 구분합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "css-inheritance"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Using CSS custom properties (variables) - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties",
      "checked": "2026-12-12",
      "scope": "var 참조와 대체값"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "문서에 --space를 8px로 선언하고 카드 안에서만 4px로 바꿉니다. 안쪽의 var(--space, 2px)는 무엇이 되며 카드 쪽 선언만 지우면 어떻게 되나요?",
    "answer": "처음에는 4px이고 카드 선언을 지우면 상속받은 8px입니다. 둘 다 참조할 값이 있어 2px는 쓰이지 않습니다."
  }
}
---

문서의 뿌리 요소에 --accent를 파랑으로 정하고 링크 색은 var(--accent, green)을 참조합니다. 별도 등록을 하지 않은 이 사용자 지정 속성은 아래 요소로 상속됩니다.

공지 영역에서만 --accent를 보라로 다시 선언하면 그 안의 링크는 보라가 됩니다. 이 선언을 지우면 부모에게서 파랑을 받으므로 아직 녹색은 나타나지 않습니다.

문서 전체에서 --accent가 정의되지 않았을 때 녹색 대체값이 쓰입니다. --accent가 12px처럼 색으로 쓰기 어려운 값이라도 이름이 정의돼 있으면 단순히 녹색으로 바뀌지는 않습니다.
