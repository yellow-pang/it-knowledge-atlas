---
{
  "id": "dom-class-list",
  "name": "요소의 클래스 목록",
  "aliases": [
    "classList"
  ],
  "tags": [
    "DOM"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "classList는 요소의 class 속성을 개별 이름 단위로 읽고 고칠 수 있는 목록입니다.",
  "summary": "이름 하나를 추가하거나 제거해 다른 스타일을 보존합니다. 이미 정해진 상태를 반영할 때는 toggle의 두 번째 인수로 결과를 지정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "css-selector"
    },
    {
      "type": "related",
      "id": "dom-selector-list"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Element: classList property - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Element/classList",
      "checked": "2026-12-12",
      "scope": "클래스 토큰 조작과 조건부 전환"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "알림 수가 2에서 3으로 늘었습니다. 매 갱신마다 점 표시 클래스를 뒤집으면 왜 어긋날까요?",
    "answer": "두 경우 모두 점이 있어야 합니다. toggle의 두 번째 인수로 알림 수가 0보다 큰지 전달해 표시를 결정합니다."
  }
}
---

카드에 card와 compact라는 클래스가 있습니다. 저장 여부를 보여 주려 className에 saved만 대입하면 기존 두 이름이 사라져 카드 크기까지 달라질 수 있습니다.

classList.add('saved')는 기존 이름을 유지합니다. 저장을 해제하면 remove('saved')로 해당 이름만 뺍니다. 같은 이름을 여러 번 추가해도 중복해서 쌓이지 않습니다.

서버가 같은 저장 결과를 두 번 보내는 상황도 생각해 봅니다. toggle('saved')만 쓰면 두 번 뒤집혀 처음으로 돌아옵니다. toggle('saved', isSaved)는 참이면 붙이고 거짓이면 빼므로 같은 상태를 거듭 받아도 표시가 맞습니다.
