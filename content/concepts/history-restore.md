---
{
  "id": "history-restore",
  "name": "탐색 기록 이동 이벤트",
  "aliases": [
    "popstate"
  ],
  "tags": [
    "브라우저 기록"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "popstate는 브라우저가 탐색 기록을 이동하며 같은 문서의 다른 기록 항목을 활성화할 때 받을 수 있는 이벤트입니다.",
  "summary": "기록을 쓰는 순간과 이전 기록으로 돌아오는 순간을 나누어 처리합니다. 활성 항목의 상태나 현재 주소에서 화면을 복원합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "history-write"
    },
    {
      "type": "related",
      "id": "url-parameters"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Window: popstate event - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Window/popstate_event",
      "checked": "2026-12-12",
      "scope": "기록 이동과 상태 복원"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "뒤로 가기로 돌아오자 event.state가 null입니다. 검색어까지 없었다고 단정해도 될까요?",
    "answer": "처음 열린 항목에는 별도 상태가 없을 수 있습니다. 현재 URL의 검색 조건을 읽어 복원할 수 있는지 확인합니다."
  }
}
---

상품 목록의 첫 화면은 1쪽입니다. 2쪽을 누르자 앱이 pushState로 주소를 바꾸고 새 목록을 그립니다. 이 호출 자체로 popstate가 발생하지는 않습니다.

사용자가 뒤로 가기를 누르면 주소는 다시 1쪽을 가리킵니다. 이때 수신기가 현재 주소에서 페이지 번호를 읽고 목록을 다시 그려야 주소와 내용이 맞습니다.

최초 항목에는 앱이 넣은 상태가 없을 수 있습니다. 처음 열 때 replaceState로 1쪽 정보를 채우거나 주소에 번호가 없을 때의 기본값을 정합니다. 복원하면서 다시 기록을 추가하면 앞으로 갈 경로를 잃을 수 있습니다.
