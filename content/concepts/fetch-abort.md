---
{
  "id": "fetch-abort",
  "name": "진행 중인 요청 취소",
  "aliases": [
    "AbortController"
  ],
  "tags": [
    "Fetch"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "AbortController는 신호를 연결한 비동기 작업에 중단 의사를 전달하는 객체입니다.",
  "summary": "fetch에 signal을 넘기면 요청 도중이나 본문을 읽는 중에도 취소할 수 있습니다. 서버에서 이미 처리한 변경은 따로 확인해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "fetch-status"
    },
    {
      "type": "related",
      "id": "request-timeout"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "AbortController: abort() method - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/AbortController/abort",
      "checked": "2026-12-12",
      "scope": "신호를 통한 요청과 응답 읽기 중단"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "파일 다운로드의 헤더를 받은 뒤 중단을 눌렀습니다. 남은 본문도 반드시 다 읽어야 할까요?",
    "answer": "신호가 연결돼 있다면 아직 완료되지 않은 본문 읽기도 중단할 수 있습니다. 의도적인 취소와 다른 실패를 구분합니다."
  }
}
---

검색어 ‘자’로 목록을 요청한 직후 ‘자료’를 입력했습니다. 앞선 요청이 더 늦게 도착하면 새 목록을 옛 결과가 덮어쓸 수 있습니다.

첫 요청에 컨트롤러의 signal을 전달하고 새 입력이 오면 기존 컨트롤러의 abort()를 호출합니다. 중단된 신호는 계속 그 상태이므로 다음 요청에는 새 컨트롤러를 만듭니다.

이미 응답을 읽고 별도 계산 중인 결과까지 되돌리지는 못합니다. 표시 직전에 최신 검색 번호도 비교합니다. 주문처럼 서버에 기록을 남기는 작업이라면 취소 신호만으로 주문이 취소됐다고 안내해서는 안 됩니다.
