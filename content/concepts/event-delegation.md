---
{
  "id": "event-delegation",
  "name": "이벤트 위임",
  "aliases": [
    "Event delegation"
  ],
  "tags": [
    "DOM 이벤트"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "이벤트 위임은 여러 하위 요소의 이벤트를 공통 조상에서 받아 어느 항목의 동작인지 구별하는 방식입니다.",
  "summary": "버블링하는 이벤트를 이용하면 나중에 추가된 버튼도 처리할 수 있습니다. 실제 클릭 위치에서 의도한 버튼을 찾아 목록 소속인지 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "event-target"
    },
    {
      "type": "prerequisite",
      "id": "dom-dataset"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Element: closest() method - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Element/closest",
      "checked": "2026-12-12",
      "scope": "자신과 조상에서 조건에 맞는 요소 찾기"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "행마다 상세 보기와 즐겨찾기 버튼이 있습니다. 행 번호만 읽어서는 왜 부족한가요?",
    "answer": "같은 행에서도 요청한 동작이 다릅니다. 클릭 지점에서 해당 버튼을 먼저 찾아 기능과 대상 번호를 함께 결정합니다."
  }
}
---

댓글마다 답글 버튼과 작성자 링크가 있습니다. 새 댓글을 붙일 때마다 버튼에 수신기를 달다 보니 특정 경로에서 추가한 댓글은 답글을 쓸 수 없었습니다.

댓글 목록에 클릭 수신기를 한 번 둡니다. 대상이 요소라면 closest('button.reply')로 자신부터 위로 올라가 가장 가까운 답글 버튼을 찾습니다. 버튼 안의 아이콘을 눌러도 같은 버튼에 닿습니다.

결과가 없거나 목록 바깥에 속하면 처리하지 않습니다. 그 뒤에만 버튼에서 댓글 번호를 읽습니다. 목록의 모든 클릭을 답글 요청으로 취급하면 작성자 링크를 누를 때도 입력창이 열릴 수 있습니다.
