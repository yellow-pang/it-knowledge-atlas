---
{
  "id": "css-inheritance",
  "name": "스타일 상속",
  "aliases": [
    "Inheritance"
  ],
  "tags": [
    "CSS"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "CSS 상속은 어떤 요소에 속성값을 따로 지정하지 않았을 때 부모의 계산된 값이 자식에게 전달되는 규칙입니다.",
  "summary": "글자색은 보통 안쪽까지 이어지지만 테두리는 부모에 한 번만 그려집니다. 무엇이 상속되는지는 속성마다 다릅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "css-selector"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Inheritance - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Inheritance",
      "checked": "2026-12-12",
      "scope": "상속 속성과 초기값"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "문단의 글자색과 테두리를 지정했습니다. 안쪽의 별도 스타일 없는 span에는 어느 속성이 이어지나요?",
    "answer": "글자색은 이어집니다. 테두리는 기본적으로 상속되지 않으므로 안쪽에 같은 선이 다시 그려지지 않습니다."
  }
}
---

알림 상자 안에 설명을 담은 span이 있습니다. 상자에 파란 글자색과 실선 테두리를 주었고 span에는 별도 규칙이 없습니다. 읽어 보면 설명도 파란색이지만 글자 주위에 또 하나의 테두리는 없습니다.

color는 기본적으로 상속됩니다. 반면 border는 부모에 그린 것을 그대로 물려받지 않습니다. 배경이 투명해 뒤쪽 색이 보이는 현상도 상속과는 다릅니다.

이제 span에 회색 글자색을 직접 지정합니다. 부모의 파란색을 바꾸더라도 이 글자는 회색으로 남습니다. 개발자 도구에서 자식에게 적용된 규칙과 부모로부터 물려받은 값을 나누어 봅니다.
