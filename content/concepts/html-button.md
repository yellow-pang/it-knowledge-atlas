---
{
  "id": "html-button",
  "name": "버튼의 기본 동작",
  "aliases": [
    "Button"
  ],
  "tags": [
    "HTML"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "HTML 버튼은 누르면 양식을 제출하거나 화면 안의 명령을 실행할 수 있는 조작 요소입니다.",
  "summary": "폼 안에서 버튼에 ‘미리보기’라고 적어도 제출 동작이 달라지지 않습니다. 맡은 일을 type으로 분명히 지정합니다.",
  "relations": [
    {
      "type": "compare",
      "id": "html-link"
    },
    {
      "type": "related",
      "id": "http-method"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "<button> HTML button element - HTML | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button",
      "checked": "2026-12-12",
      "scope": "type과 양식 제출"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "수량 증가와 주문 확정 버튼의 type은 무엇이 좋고 증가 버튼에는 무엇을 연결해야 하나요?",
    "answer": "증가는 button으로 두고 수량을 바꾸는 동작을 연결합니다. 확정은 submit입니다. type만 지정해서 수량이 증가하지는 않습니다."
  },
  "comparisonTable": {
    "caption": "버튼 종류",
    "columns": [
      "종류",
      "기본 역할"
    ],
    "rows": [
      [
        "button",
        "별도의 제출 동작 없음"
      ],
      [
        "submit",
        "양식 제출 시도"
      ],
      [
        "reset",
        "초기 상태로 복원"
      ]
    ]
  }
}
---

글쓰기 폼에 미리보기와 저장 버튼이 있습니다. 미리보기를 눌렀는데 내용이 서버로 전송되고 페이지까지 바뀝니다. 클릭 처리 코드에 저장 요청이 없어도 이런 일이 생깁니다.

일반적인 폼에 연결된 button은 type을 생략하면 제출 버튼으로 동작할 수 있습니다. 미리보기는 type="button"으로 두고 화면을 갱신할 처리만 연결합니다. 저장은 type="submit"으로 지정해 검증과 제출을 거치게 합니다.

버튼을 차례로 눌러 제출 이벤트를 세어 보세요. 유효한 입력일 때 저장에서만 한 번 발생해야 합니다.
