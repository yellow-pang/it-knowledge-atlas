---
{
  "id": "event-default",
  "name": "브라우저 기본 동작 취소",
  "aliases": [
    "preventDefault"
  ],
  "tags": [
    "DOM 이벤트"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "preventDefault는 취소할 수 있는 이벤트에 연결된 브라우저의 기본 동작을 막는 메서드입니다.",
  "summary": "링크를 따라가거나 양식을 보내는 동작과 사건이 조상에게 전달되는 과정은 별도로 제어합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "event-propagation"
    },
    {
      "type": "prerequisite",
      "id": "html-link"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Event: preventDefault() method - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault",
      "checked": "2026-12-12",
      "scope": "취소 가능 여부와 전파의 관계"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "양식의 새로 고침은 막고 바깥에서 제출 횟수는 기록하고 싶습니다. submit 처리 시 무엇을 취소할까요?",
    "answer": "취소 가능한 submit의 기본 전송 동작만 preventDefault로 막습니다. 상위 수신기가 사건을 받도록 전파는 유지합니다."
  }
}
---

글을 수정하는 중에 다른 페이지로 가는 링크를 눌렀습니다. 아직 저장하지 않은 내용이 있다면 이동 전에 사용자의 선택을 받고 싶습니다.

취소할 수 있는 일반 클릭을 처리할 때 preventDefault를 호출하면 브라우저가 곧장 링크를 따라가지 않습니다. 그 뒤 확인을 받아 사용자가 떠나기로 했을 때만 직접 이동합니다.

이때 상위 목록의 클릭 기록은 남을 수 있습니다. 기본 동작을 막아도 사건의 전파는 이어지기 때문입니다. 취소할 수 없는 사건이나 passive로 등록한 수신기에서는 이 호출로 기본 동작을 막을 수 없습니다.
