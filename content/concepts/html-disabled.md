---
{
  "id": "html-disabled",
  "name": "비활성 입력과 읽기 전용 입력",
  "aliases": [
    "Disabled"
  ],
  "tags": [
    "HTML 폼"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "disabled는 입력 요소의 사용을 막고 readonly는 지원하는 입력에서 사용자의 내용 변경을 막습니다.",
  "summary": "수정할 수 없는 두 칸이 제출할 때는 다르게 동작합니다. 초점을 옮길 수 있는지, 전송 목록에 들어가는지 나누어 봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "html-label"
    },
    {
      "type": "related",
      "id": "html-select"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "disabled HTML attribute - HTML | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/disabled",
      "checked": "2026-12-12",
      "scope": "초점과 제출 여부"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "이름이 있는 텍스트 입력에 쿠폰 코드를 표시하고 사용자가 수정하지 못하게 하되 제출에는 포함하고 싶습니다. 어떤 속성이 맞을까요?",
    "answer": "readonly가 이 목적에 맞습니다. disabled를 쓰면 기본 제출에서 빠집니다. 쿠폰의 유효성은 서버에서 따로 확인합니다."
  },
  "comparisonTable": {
    "caption": "일반 텍스트 입력 비교",
    "columns": [
      "속성",
      "키보드 초점",
      "기본 제출"
    ],
    "rows": [
      [
        "readonly",
        "가능",
        "포함"
      ],
      [
        "disabled",
        "불가",
        "제외"
      ]
    ]
  }
}
---

이름이 각각 order와 customer인 텍스트 입력 두 개에 주문 번호와 고객 번호가 채워져 있습니다. 주문 번호에는 readonly, 고객 번호에는 disabled가 붙어 있습니다.

일반 폼을 제출하면 주문 번호는 들어가지만 고객 번호는 빠집니다. 키보드로 이동할 때도 읽기 전용 텍스트 입력에는 초점을 둘 수 있지만 비활성 입력에는 둘 수 없습니다.

비활성인 고객 칸이 화면에 보인다는 이유로 서버에서 반드시 값이 온다고 가정하면 처리가 어긋납니다. 요소의 종류도 확인하세요. 선택 상자에는 텍스트 입력과 같은 readonly가 적용되지 않습니다.
