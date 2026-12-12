---
{
  "id": "fetch-json",
  "name": "응답 본문의 JSON 해석",
  "aliases": [
    "Response.json"
  ],
  "tags": [
    "Fetch"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "Response.json()은 응답 본문을 끝까지 읽고 JSON 문법으로 해석한 결과를 비동기로 돌려줍니다.",
  "summary": "성공 상태를 확인한 뒤에도 본문이 비었거나 형식이 틀리면 해석에 실패합니다. 한 번 소비한 본문을 그대로 다시 읽을 수도 없습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "fetch-status"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Response: json() method - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Response/json",
      "checked": "2026-12-12",
      "scope": "비동기 본문 소비와 해석 실패"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "200 응답을 받았지만 서버가 로그인 화면의 HTML을 보냈습니다. 어떤 단계에서 문제가 드러날까요?",
    "answer": "상태 검사는 통과해도 HTML은 JSON 문법에 맞지 않아 json()에서 실패합니다. 최종 응답 주소와 내용 형식을 확인합니다."
  }
}
---

할 일을 삭제한 서버가 204로 성공을 알렸습니다. 공통 요청 함수가 성공한 응답마다 json()을 호출하자 삭제는 됐는데 화면에는 오류가 떴습니다.

이 응답에는 본문이 없습니다. 빈 문자열은 유효한 JSON 값이 아니므로 해석할 수 없습니다. 본문을 보내지 않는 성공 응답은 상태만 처리하고 목록을 갱신하면 됩니다.

한편 목록을 받는 요청에서 기록용으로 text()를 먼저 호출하면 뒤이어 json()으로 같은 본문을 읽을 수 없습니다. 한 번 읽은 결과를 보관해 필요한 처리에 나누어 씁니다. 해석한 값이 예상한 배열인지도 따로 확인합니다.
