---
{
  "id": "event-target",
  "name": "이벤트 대상과 처리 위치",
  "aliases": [
    "currentTarget"
  ],
  "tags": [
    "DOM 이벤트"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "target은 수신기에서 보이는 이벤트 대상이고 currentTarget은 지금 수신기를 실행 중인 요소입니다.",
  "summary": "한 번의 클릭을 여러 곳에서 처리하면 실행 위치에 따라 currentTarget이 달라집니다. 필요한 값은 수신기가 실행되는 동안 읽습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "event-propagation"
    },
    {
      "type": "related",
      "id": "dom-dataset"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Event: currentTarget property - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Event/currentTarget",
      "checked": "2026-12-12",
      "scope": "등록된 요소와 발생 대상의 차이"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "버튼 수신기를 없애고 상위 목록에만 등록했습니다. 글자 없는 버튼 여백을 클릭하면 두 속성은 각각 무엇을 가리킬까요?",
    "answer": "target은 클릭한 버튼이고 currentTarget은 수신기가 실행되는 목록입니다. 등록 위치가 바뀌어 두 값이 달라졌습니다."
  },
  "comparisonTable": {
    "caption": "그림을 누른 경우",
    "columns": [
      "수신기 위치",
      "target",
      "currentTarget"
    ],
    "rows": [
      [
        "버튼",
        "그림",
        "버튼"
      ],
      [
        "바깥 목록",
        "그림",
        "목록"
      ]
    ]
  }
}
---

삭제 버튼에 휴지통 모양의 이미지가 들어 있습니다. 버튼에만 data-item-id="42"가 있고 클릭 수신기도 버튼에 등록합니다. 그림을 누를 때만 번호가 비어 있는 버그가 생겼습니다.

버튼 여백을 누르면 target이 버튼입니다. 그림 위에서는 이미지가 target이 될 수 있어 같은 속성을 찾지 못합니다. 양쪽 모두 수신기가 붙은 currentTarget은 버튼입니다.

이 수신기에서는 currentTarget에서 번호를 읽어 처리합니다. 확인 창의 응답을 기다려야 한다면 먼저 번호를 보관합니다. 나중에 이벤트 객체를 다시 읽을 때는 currentTarget이 null일 수 있습니다.
