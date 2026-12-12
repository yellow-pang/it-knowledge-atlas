---
{
  "id": "http-cookie",
  "name": "HTTP 쿠키",
  "aliases": [
    "Cookie",
    "HTTP Cookie",
    "쿠키"
  ],
  "tags": [
    "Set-Cookie",
    "경로",
    "브라우저 저장"
  ],
  "domains": [
    "network"
  ],
  "definition": "HTTP 쿠키는 브라우저가 이름과 값을 저장해 두었다가 조건에 맞는 요청에 실어 보내는 데이터입니다.",
  "summary": "서버의 응답에는 저장을 요청하는 Set-Cookie가, 이후 브라우저의 요청에는 저장된 값을 돌려주는 Cookie가 들어갈 수 있습니다.",
  "relations": [
    {
      "id": "http-message",
      "type": "prerequisite"
    },
    {
      "id": "web-url",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "RFC 6265",
      "url": "https://www.rfc-editor.org/rfc/rfc6265.html",
      "checked": "2026-12-12",
      "scope": "3.1절 예제와 5.1.4절의 경로 일치, 5.4절 Cookie 헤더"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료를 대조하고 설명과 회상 과제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 웹사이트의 쿠키 경로가 /study입니다. 만료되지 않았고 다른 조건도 맞을 때 /study/today와 /studyroom 중 어느 요청에 이 쿠키가 실릴까요?",
    "answer": "/study/today에만 실립니다. /study 뒤가 경로 구분 기호인 /로 이어집니다. /studyroom은 앞의 글자만 같고 경로 구간이 다릅니다."
  }
}
---

학습 화면에서 글자 크기를 크게 선택했습니다. 서버는 응답의 Set-Cookie에 설정 이름 font와 값 large를 담아 브라우저에 보관을 요청합니다.

브라우저가 이 쿠키를 받아들이면 다음 요청의 목적지와 경로 등을 살펴 전송할지 정합니다. 서버가 범위를 /study로 정했다면 /study와 그 아래 경로가 후보입니다.

브라우저가 /study/today를 요청할 때 Cookie에 font=large를 담아 보내면 서버는 그 값을 보고 큰 글씨로 표시할 화면을 만들 수 있습니다.

브라우저에서 쿠키를 지운 뒤에는 같은 주소로 들어가도 이전 설정이 전달되지 않을 수 있습니다. 글자 크기 설정을 받았다는 사실만으로 사용자의 신원을 확인할 수도 없습니다.
