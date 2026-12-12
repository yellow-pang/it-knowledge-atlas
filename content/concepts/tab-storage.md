---
{
  "id": "tab-storage",
  "name": "탭 단위 임시 저장소",
  "aliases": [
    "sessionStorage"
  ],
  "tags": [
    "브라우저 저장소"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "sessionStorage는 출처와 탭의 페이지 세션에 따라 분리되는 브라우저 저장소입니다.",
  "summary": "같은 탭의 새로 고침을 견디면서 탭마다 다른 임시 값을 유지할 때 적합합니다. 탭을 닫은 뒤에도 필요한 원본은 별도로 보관합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "web-url"
    },
    {
      "type": "compare",
      "id": "origin-storage"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Window: sessionStorage property - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage",
      "checked": "2026-12-12",
      "scope": "탭과 출처에 따른 페이지 세션"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "같은 탭에서 신청 화면을 새로 고친 경우와 탭을 닫고 나중에 독립된 탭을 만든 경우에 같은 임시값을 기대해도 될까요?",
    "answer": "새로 고침은 페이지 세션을 유지합니다. 탭을 닫으면 세션이 끝나므로 새 탭에서 그 값을 다시 쓸 수 있다고 기대하면 안 됩니다."
  }
}
---

두 과목의 수강 신청 화면을 독립된 탭으로 열었습니다. 첫 탭은 오전반, 둘째는 오후반을 선택했습니다. 새로 고쳐도 각 탭에서 마지막으로 선택한 반을 보여 주려 합니다.

각 화면이 같은 키로 sessionStorage에 선택을 기록합니다. 출처가 같아도 탭마다 저장 영역이 나뉘어 한쪽 선택이 다른 쪽을 계속 덮어쓰지 않습니다.

기존 창과 opener 관계를 유지한 채 연 새 창에서는 처음에 원래 저장소의 사본을 받을 수 있습니다. 그 뒤 변경은 별개입니다. 새 창은 무조건 비었다고 가정하면 이전 과목의 값으로 시작하는 문제가 생길 수 있습니다.
