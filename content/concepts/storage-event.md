---
{
  "id": "storage-event",
  "name": "다른 창의 저장소 변경 알림",
  "aliases": [
    "StorageEvent"
  ],
  "tags": [
    "브라우저 저장소"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "storage 이벤트는 다른 문서에서 공유 중인 웹 저장소의 값이 바뀌었음을 알려 줍니다.",
  "summary": "값을 쓴 창은 자신의 변경에 대한 이벤트를 받지 않습니다. 같은 저장 영역을 쓰는 다른 문서에서 갱신을 감지하는 용도입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "origin-storage"
    },
    {
      "type": "prerequisite",
      "id": "tab-storage"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Window: storage event - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Window/storage_event",
      "checked": "2026-12-12",
      "scope": "저장소 종류별 알림 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "두 탭 중 설정을 바꾼 쪽만 테마가 예전 그대로입니다. 어디서 처리할 동작이 빠졌을까요?",
    "answer": "저장을 실행한 쪽에서 현재 화면에도 새 테마를 직접 적용해야 합니다. 자신의 쓰기에 따른 storage 알림은 오지 않습니다."
  }
}
---

강의 목록과 상세 화면을 같은 출처의 서로 다른 탭에 열었습니다. 목록에서 ‘큰 글씨’를 선택하면 상세 화면도 새로 고침 없이 바뀌게 만들려고 합니다.

목록은 화면을 직접 바꾸고 localStorage에 값을 씁니다. 상세 화면은 storage 이벤트의 key가 글씨 크기인지 확인한 뒤 newValue를 적용합니다. 설정이 삭제돼 값이 null이면 기본값으로 되돌립니다.

양쪽에서 이벤트만 기다리면 선택한 탭의 글씨는 그대로입니다. sessionStorage로 바꾸어도 독립된 두 탭은 같은 저장 영역을 쓰지 않으므로 이 방식으로 변경이 전달되지 않습니다.
