---
{
  "id": "focus-visible",
  "name": "키보드 초점 표시",
  "aliases": [
    "Focus Visible"
  ],
  "tags": [
    "웹 접근성"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "초점 표시는 키보드로 명령을 내릴 때 어느 요소가 그 명령을 받을지 눈으로 확인할 수 있는 단서입니다.",
  "summary": "초점이 이동하는 기능과 그 위치를 알아내는 기능을 모두 시험합니다. 포인터를 올렸을 때만 색이 바뀌는 화면은 키보드로 찾기 어려울 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "keyboard-order"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Understanding Success Criterion 2.4.7: Focus Visible | WAI | W3C",
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html",
      "checked": "2026-12-12",
      "scope": "현재 조작 대상의 시각적 표시"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "탭 메뉴에서 열린 탭에는 밑줄이 있지만 다른 탭으로 키보드 초점을 옮겨도 밑줄은 그대로입니다. 무엇을 더 보여 줘야 할까요?",
    "answer": "열린 탭과 현재 키를 받을 탭이 다를 수 있습니다. 선택 상태의 밑줄과 별개로 초점이 있는 탭에도 보이는 표시가 필요합니다."
  }
}
---

장바구니에 수량 변경 버튼과 삭제 버튼이 붙어 있습니다. Tab을 눌러도 아무 표시가 없다면 Enter를 눌렀을 때 어느 버튼이 실행될지 예측하기 어렵습니다.

스타일을 확인하니 기본 윤곽선을 없애고 마우스를 올렸을 때만 배경을 바꾸고 있었습니다. 키보드로 이동해도 현재 버튼의 테두리나 윤곽선이 분명하게 드러나도록 고칩니다.

이후 포인터를 다른 곳에 두고 세 버튼을 앞뒤로 오갑니다. 밝은 배경과 어두운 배경에서 표시가 묻히지 않는지, 다음 요소로 이동하기 전에 표시가 사라지지 않는지 살핍니다.
