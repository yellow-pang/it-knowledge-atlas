---
{
  "id": "html-dialog",
  "name": "모달 대화 상자",
  "aliases": [
    "HTML dialog"
  ],
  "tags": [
    "웹 접근성"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "모달 대화 상자는 사용자가 닫기 전까지 바깥 문서와의 상호작용을 제한하는 별도 작업 영역입니다.",
  "summary": "dialog를 showModal()로 열면 배경이 비활성화됩니다. 처음 초점을 받을 요소와 키보드로도 닫을 수 있는 방법을 마련합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "keyboard-order"
    },
    {
      "type": "related",
      "id": "html-inert"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "<dialog> HTML dialog element - HTML | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog",
      "checked": "2026-12-12",
      "scope": "모달 표시, 초점과 닫기"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "사전을 띄운 채 뒤의 문서에 글을 써야 합니다. showModal()을 쓰면 어떤 불편이 생길까요?",
    "answer": "배경이 비활성화되어 문서에 초점을 옮겨 입력할 수 없습니다. 두 영역을 함께 쓰려면 비모달 표시를 고려합니다."
  }
}
---

작성 중인 노트를 비우기 전에 확인을 받습니다. 화면 가운데 상자를 그리고 배경을 어둡게 칠했는데 Tab을 몇 번 누르면 뒤쪽 목록의 링크가 선택됩니다.

dialog 요소에 제목과 ‘계속 작성’, ‘비우기’ 버튼을 넣고 showModal()로 엽니다. 실수로 내용을 지우지 않도록 ‘계속 작성’에 autofocus를 줍니다. 닫을 때는 close() 같은 대화 상자의 동작을 사용합니다.

같은 요소라도 show()로 열면 바깥 조작이 가능한 비모달 상태입니다. 참고 자료를 열어 두고 원문을 입력해야 하는 경우처럼 바깥의 작업을 계속할 필요가 있는지 살핍니다.
