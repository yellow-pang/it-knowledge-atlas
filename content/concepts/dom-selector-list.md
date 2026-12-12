---
{
  "id": "dom-selector-list",
  "name": "선택 결과와 정적 목록",
  "aliases": [
    "querySelectorAll"
  ],
  "tags": [
    "DOM"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "querySelectorAll은 호출 시점에 선택자와 일치하는 요소들을 문서 순서로 모아 반환합니다.",
  "summary": "결과 목록의 구성은 고정됩니다. 목록에 담긴 요소 자체는 계속 바뀔 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "css-selector"
    },
    {
      "type": "related",
      "id": "dom-text"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Document: querySelectorAll() method - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll",
      "checked": "2026-12-12",
      "scope": "문서 순서와 정적 NodeList"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "선택 결과 두 개 중 첫째의 제목을 고친 뒤 같은 조건의 셋째 요소를 문서에 추가했습니다. 기존 목록에서 보이는 변화는 무엇인가요?",
    "answer": "첫째 요소의 새 제목은 읽을 수 있습니다. 기존 목록의 길이는 2이고 새 요소는 다시 조회해야 포함됩니다."
  }
}
---

도서 목록에서 .unread로 미독 항목을 찾았더니 세 개였습니다. 첫 책을 읽고 그 요소에서 unread 클래스를 뺍니다. 앞서 받은 목록의 length는 여전히 3입니다.

목록은 처음 골라 놓은 요소 세 개를 그대로 가리킵니다. 첫 요소의 클래스 정보를 다시 읽으면 방금 지운 이름이 없습니다. 요소를 복사해 보관한 것은 아니기 때문입니다.

지금 남은 미독 수가 궁금하면 같은 조건으로 다시 조회합니다. 반대로 처음 고른 책을 모두 읽음 처리하려면 기존 목록을 순회해도 도중에 항목이 당겨져 다음 책을 건너뛸 일이 없습니다.
