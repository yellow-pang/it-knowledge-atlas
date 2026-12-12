---
{
  "id": "http-method",
  "name": "HTTP 메서드",
  "aliases": [
    "HTTP Method",
    "GET",
    "POST",
    "PUT"
  ],
  "tags": [
    "조회",
    "생성",
    "교체"
  ],
  "domains": [
    "network"
  ],
  "definition": "HTTP 메서드는 요청한 대상에 대해 어떤 동작을 원하는지 나타내는 이름입니다.",
  "summary": "같은 독서 메모라도 내용을 읽는 일, 새 메모 등록을 맡기는 일, 정해진 주소의 내용을 통째로 바꾸는 일은 서로 다른 요청입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "http-message"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "RFC 9110 · 9.3 메서드 정의",
      "url": "https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3",
      "checked": "2026-12-12",
      "scope": "GET 조회, POST의 대상별 처리, PUT의 생성·교체"
    },
    {
      "title": "RFC 9110 · 9.2.2 멱등성",
      "url": "https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2",
      "checked": "2026-12-12",
      "scope": "반복했을 때 의도한 효과"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "메모 7을 읽기, 새 번호 발급을 서버에 맡겨 등록하기, 메모 7 전체를 교체하기에 맞는 메서드와 대상을 골라 보세요.",
    "answer": "GET /notes/7로 읽고, 이 서비스의 등록 규칙에 따라 POST /notes로 새 번호를 받습니다. 정해진 주소의 전체 상태를 교체할 때는 PUT /notes/7을 씁니다."
  }
}
---

이 예에서는 /notes가 메모 모음이고 /notes/7이 일곱 번째 메모의 주소라고 정합니다. GET으로 /notes/7을 요청하면 그 메모의 현재 내용을 가져올 수 있습니다.

POST는 보낸 내용을 대상의 규칙에 따라 처리해 달라는 뜻입니다. 여기서는 /notes가 새 메모를 등록하고 번호를 정하도록 설계했습니다. 서비스에 따라 POST는 다른 처리에도 쓰입니다.

PUT은 지정한 주소의 상태를 보낸 내용대로 만들거나 교체해 달라는 뜻입니다. 예를 들어 /notes/7에 메모 전체를 PUT하면 그 주소의 내용을 교체하도록 요청합니다.

요청을 반복했을 때도 생각해 보세요. 매번 번호를 발급하는 POST를 두 번 보내면 서로 다른 메모 두 건이 생길 수 있습니다. 같은 주소에 같은 내용으로 PUT을 반복하면 의도한 최종 내용은 같습니다.
