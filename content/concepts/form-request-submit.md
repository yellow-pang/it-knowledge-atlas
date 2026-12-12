---
{
  "id": "form-request-submit",
  "name": "제출 버튼을 통한 양식 전송",
  "aliases": [
    "requestSubmit"
  ],
  "tags": [
    "폼 검증"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "requestSubmit은 지정한 제출 버튼을 누른 것처럼 브라우저의 양식 제출 절차를 시작하는 메서드입니다.",
  "summary": "일반적인 설정에서는 유효성 검사를 거칩니다. 어느 버튼을 제출자로 선택했느냐에 따라 함께 보내는 값도 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "html-button"
    },
    {
      "type": "prerequisite",
      "id": "form-validity"
    },
    {
      "type": "related",
      "id": "event-default"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "HTMLFormElement: requestSubmit() method - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/requestSubmit",
      "checked": "2026-12-12",
      "scope": "유효성 검사와 제출자 지정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "두 제출 버튼 중 ‘견적 요청’의 값까지 포함하려고 합니다. requestSubmit에 인수 없이 호출할 때와 무엇을 다르게 해야 할까요?",
    "answer": "그 양식에 속한 견적 요청 제출 버튼을 인수로 지정합니다. 생략하면 특정 버튼의 이름과 값이 선택되지 않습니다."
  },
  "comparisonTable": {
    "caption": "기본 설정에서 호출 결과",
    "columns": [
      "호출",
      "내장 검사",
      "submit 이벤트"
    ],
    "rows": [
      [
        "requestSubmit(버튼)",
        "실행",
        "통과 시 발생"
      ],
      [
        "submit()",
        "생략",
        "생략"
      ]
    ]
  }
}
---

글쓰기 화면에 ‘미리 보기’와 ‘발행’ 버튼이 있습니다. 두 버튼의 name은 action이고 value는 각각 preview와 publish입니다. 키보드 단축키로도 발행을 지원하려 합니다.

발행 버튼을 인수로 form.requestSubmit(publishButton)을 호출합니다. 필수 제목이 비었다면 기본 검사가 전송을 막습니다. 통과하면 submit 수신기에서 발행 버튼이 제출자라는 사실도 읽을 수 있습니다.

form.submit()을 직접 부르면 내장 검사와 submit 이벤트가 생략됩니다. 이 경로에서만 빈 제목이 전송되거나 수신기에 둔 저장 처리가 빠지는 이유가 됩니다.
