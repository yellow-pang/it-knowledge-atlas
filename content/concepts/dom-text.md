---
{
  "id": "dom-text",
  "name": "노드의 텍스트 내용",
  "aliases": [
    "textContent"
  ],
  "tags": [
    "DOM"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "textContent는 노드에 포함된 텍스트를 읽거나 자식들을 새 텍스트로 바꾸는 속성입니다.",
  "summary": "요소에서 읽으면 하위 요소 안의 글도 이어집니다. 쓸 때는 입력한 꺾쇠를 HTML 태그로 해석하지 않습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "html-heading"
    },
    {
      "type": "related",
      "id": "dom-selector-list"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Node: textContent property - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent",
      "checked": "2026-12-12",
      "scope": "자손 텍스트와 쓰기 동작"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "제목 안에 강조 요소와 삭제 버튼이 있습니다. 제목 전체의 textContent에 새 이름을 쓰면 버튼은 어떻게 되나요?",
    "answer": "버튼도 자식이므로 제거됩니다. 이름만 담은 요소를 두고 그 안의 글자만 교체하면 버튼을 유지할 수 있습니다."
  }
}
---

‘장바구니’라는 버튼 안에 수량 2를 나타내는 작은 span이 있습니다. 버튼에서 textContent를 읽으면 버튼 문구와 숫자가 문서에 적힌 공백까지 포함해 이어집니다.

수량을 3으로 고치려고 버튼 자체의 textContent에 3을 쓰면 문구와 span까지 사라집니다. 바꾸려던 범위보다 한 단계 위에서 자식 전체를 교체했기 때문입니다.

수량용 span을 따로 찾아 그 요소의 내용만 바꿉니다. 일반 텍스트로 표시할 상품명도 별도 요소에 씁니다. 예를 들어 상품명이 <봄>이라면 꺾쇠까지 그대로 보입니다.
