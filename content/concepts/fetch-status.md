---
{
  "id": "fetch-status",
  "name": "응답 수신과 HTTP 성공",
  "aliases": [
    "Response.ok"
  ],
  "tags": [
    "Fetch"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "fetch는 서버의 응답 상태와 헤더를 받으면 오류 상태 코드가 와도 응답 객체를 돌려줄 수 있습니다.",
  "summary": "응답을 받지 못한 경우와 서버가 오류로 응답한 경우를 구분합니다. 응답의 ok는 200부터 299까지일 때 참입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "fetch-options"
    },
    {
      "type": "prerequisite",
      "id": "http-status"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Window: fetch() method - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch",
      "checked": "2026-12-12",
      "scope": "응답 상태와 거절되는 경우"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "서버가 503을 반환했습니다. 응답이 없다며 상태 코드 기록을 생략해도 될까요?",
    "answer": "503 응답을 받은 상황입니다. ok는 거짓이지만 상태를 기록하고 일시적인 서비스 문제로 안내할 수 있습니다."
  },
  "comparisonTable": {
    "caption": "요청 뒤 관찰할 값",
    "columns": [
      "결과",
      "응답 상태",
      "ok"
    ],
    "rows": [
      [
        "생성 성공",
        "201",
        "참"
      ],
      [
        "찾을 수 없음",
        "404",
        "거짓"
      ],
      [
        "연결 자체 실패",
        "응답 없음",
        "확인 불가"
      ]
    ]
  }
}
---

북마크 42번을 여는 화면에서 통신 오류를 잡는 코드만 작성했습니다. 이미 삭제된 북마크인데도 오류 처리로 넘어가지 않고 빈 제목이 나타납니다.

서버가 404와 오류 설명을 보냈다면 fetch는 정상적으로 Response를 줄 수 있습니다. status가 404이면 찾을 수 없다는 안내를 보여 주고, 성공한 경우에만 북마크 데이터로 해석합니다.

인터넷 연결이 끊겨 요청에 실패했다면 응답 상태 자체를 읽을 수 없을 수 있습니다. 연결을 확인할 기회를 줍니다. 두 상황에 똑같이 재시도를 권하면 삭제된 번호를 계속 요청하게 됩니다.
