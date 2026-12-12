---
{
  "id": "html-checkbox",
  "name": "체크박스의 선택과 전송",
  "aliases": [
    "Checkbox"
  ],
  "tags": [
    "HTML 폼"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "체크박스는 각 항목의 선택 여부를 독립적으로 바꾸며 선택한 항목만 양식 데이터에 포함하는 입력 요소입니다.",
  "summary": "선택하지 않은 항목은 보통 이름과 값이 모두 빠집니다. 수신 쪽에서 값이 없다는 사실을 어떻게 해석할지 정해야 합니다.",
  "relations": [
    {
      "type": "compare",
      "id": "html-radio"
    },
    {
      "type": "prerequisite",
      "id": "html-label"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "<input type=\"checkbox\"> HTML attribute value - HTML | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/checkbox",
      "checked": "2026-12-12",
      "scope": "체크 상태와 전송 값"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "세 알림 채널 중 이메일만 선택했습니다. 선택하지 않은 두 채널의 값도 false로 전송될까요?",
    "answer": "기본 폼에서는 선택한 이메일 항목만 전송됩니다. 빠진 항목을 해제로 처리할지는 서버와 정해야 합니다."
  },
  "comparisonTable": {
    "caption": "같은 name으로 세 항목을 만든 경우",
    "columns": [
      "입력 방식",
      "동시에 선택 가능한 수",
      "미선택 항목"
    ],
    "rows": [
      [
        "라디오 버튼",
        "최대 한 개",
        "제출에서 제외"
      ],
      [
        "체크박스",
        "최대 세 개",
        "제출에서 제외"
      ]
    ]
  }
}
---

관심 분야 세 개에 같은 이름 topic을 주고 전송할 값은 db, web, os로 둡니다. 데이터베이스와 운영체제를 고르면 같은 이름으로 두 값이 들어갑니다. 웹에 대한 false라는 문자열은 들어가지 않습니다.

브라우저에서 FormData의 getAll("topic")으로 확인하면 여러 값을 한 번에 읽을 수 있습니다. 하나만 읽는 코드로 처리하면 마지막 선택이 사라진 것처럼 보일 수 있습니다.

수정 화면에서 전부 해제했다면 이름 자체가 빠집니다. 일부만 수정하는 서비스라면 ‘모두 지움’과 ‘수정하지 않음’을 구분하는 규칙이 더 필요합니다.
