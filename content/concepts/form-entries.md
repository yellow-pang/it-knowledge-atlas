---
{
  "id": "form-entries",
  "name": "양식의 전송 항목",
  "aliases": [
    "FormData"
  ],
  "tags": [
    "폼 검증"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "FormData는 전송할 이름과 값의 쌍을 모아 두며 같은 이름을 여러 번 허용합니다.",
  "summary": "양식을 인수로 주면 그 시점에 전송 대상인 항목을 모읍니다. 이름이 같은 선택값 전체를 읽으려면 getAll을 사용합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "html-checkbox"
    },
    {
      "type": "prerequisite",
      "id": "html-disabled"
    },
    {
      "type": "prerequisite",
      "id": "form-request-submit"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "FormData: FormData() constructor - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/FormData/FormData",
      "checked": "2026-12-12",
      "scope": "양식과 제출자로부터 항목 구성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "체크한 항목 두 개가 네트워크 기록에는 모두 있는데 객체로 바꾸니 하나만 남았습니다. 무엇을 확인할까요?",
    "answer": "같은 키를 하나만 저장하는 객체로 바꾸면서 앞의 값이 덮였는지 확인합니다. 복수 항목은 getAll로 배열을 만들어 보존합니다."
  }
}
---

강의 필터에 name이 topic인 체크박스 세 개가 있습니다. db와 os는 선택했고 ai는 비웠습니다. 화면에 보이는 수강 번호 칸에는 disabled를 걸어 두었습니다.

new FormData(form)으로 항목을 모아 getAll('topic')을 호출하면 db와 os를 받습니다. get으로 하나만 읽으면 두 번째 선택을 놓칩니다. 선택하지 않은 ai와 비활성 수강 번호는 목록에 없습니다.

이후 화면에서 ai를 체크해도 이미 만든 객체의 내용이 자동으로 달라지지는 않습니다. 제출 직전에 다시 모으거나 객체에 변경 값을 반영해야 최종 선택과 일치합니다.
