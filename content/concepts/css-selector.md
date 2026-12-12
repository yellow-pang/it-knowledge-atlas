---
{
  "id": "css-selector",
  "name": "CSS 선택자와 적용 범위",
  "aliases": [
    "CSS Selector"
  ],
  "tags": [
    "CSS"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "CSS 선택자는 문서에서 특정 스타일 규칙을 적용할 요소를 찾는 조건입니다.",
  "summary": "같은 이름의 요소도 어디에 들어 있는지에 따라 다르게 꾸밀 수 있습니다. 바로 아래 자식인지 더 깊은 자손까지 포함할지가 핵심입니다.",
  "relations": [
    {
      "type": "related",
      "id": "html-heading"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "CSS selectors and combinators - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Selectors/Selectors_and_combinators",
      "checked": "2026-12-12",
      "scope": "종류와 결합자"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "목록 안에 다른 목록이 있습니다. 바깥 ul의 클래스가 menu라면 모든 단계의 li와 첫 단계 li를 각각 어떻게 고를까요?",
    "answer": ".menu li는 내부의 모든 li를 고릅니다. .menu > li는 menu의 직접 자식인 li만 고릅니다."
  }
}
---

안내문에 본문 문단 하나와 인용문 안의 문단 하나가 있습니다. 두 문단은 모두 p 요소입니다. 안내문 전체를 감싼 요소에는 notice라는 클래스를 붙였습니다.

.notice p는 안내문 안의 모든 p를 찾으므로 인용문까지 두 곳이 바뀝니다. .notice > p는 바로 아래의 p만 찾으므로 인용문 안쪽은 제외됩니다.

본문 문단에 상자를 하나 더 씌우면 두 번째 규칙도 그 문단을 찾지 못합니다. 구조가 자주 바뀌는 화면에서 특정 역할의 문단만 꾸미려면 그 역할을 나타내는 클래스를 문단에 직접 붙일 수 있습니다.
