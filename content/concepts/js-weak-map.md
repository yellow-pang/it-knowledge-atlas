---
{
  "id": "js-weak-map",
  "name": "WeakMap과 객체 수명",
  "aliases": [
    "JavaScript WeakMap",
    "약한 키 참조"
  ],
  "tags": [
    "JavaScript",
    "메모리 관리"
  ],
  "domains": [
    "programming"
  ],
  "definition": "WeakMap은 객체를 키로 쓸 때 그 키를 등록했다는 사실만으로 객체가 메모리에 계속 남도록 붙잡지 않는 컬렉션입니다.",
  "summary": "원본 객체를 가진 동안에만 부가 정보를 찾아 쓸 때 유용합니다.",
  "relations": [
    {
      "id": "js-map-keys",
      "type": "prerequisite"
    },
    {
      "id": "class-instance",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Global Objects.WeakMap",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap",
      "checked": "2026-12-12",
      "scope": "객체 키의 약한 참조와 키 열거가 제공되지 않는 이유"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "문서를 닫아도 최근 문서 배열에 같은 객체가 남아 있습니다. WeakMap에 등록하면 그 객체가 사라질까요?",
    "answer": "배열이 계속 사용 중이고 거기서 문서를 가리킨다면 회수되지 않습니다. 약한 참조는 다른 곳에서 만든 강한 참조를 없애지 않습니다."
  }
}
---

편집기에서 열린 문서 객체마다 마지막으로 선택한 문단 번호를 붙입니다. 외부에서 받은 문서에 새 속성을 더하는 대신 new WeakMap()으로 만든 notes에 notes.set(doc, 3)으로 기록합니다.

문서를 보는 동안에는 notes.get(doc)으로 3을 얻습니다. 문서가 닫히고 다른 곳에서도 객체를 더 이상 강하게 참조하지 않으면 메모리 관리기가 이를 회수할 수 있습니다. 닫은 순간에 곧바로 회수된다는 보장은 없습니다.

WeakMap은 보관 중인 키의 전체 목록을 얻는 기능을 제공하지 않습니다. 언제 회수되는지에 따라 명단이 달라질 수 있기 때문입니다. 열린 문서 개수를 표시하려면 문서의 열기와 닫기를 관리하는 쪽에서 따로 집계합니다.
