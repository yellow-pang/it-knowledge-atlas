---
{
  "id": "html-select",
  "name": "선택 상자와 옵션 값",
  "aliases": [
    "HTML Select"
  ],
  "tags": [
    "HTML 폼"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "select는 미리 정한 옵션에서 값을 고르게 하는 요소로 화면에 보이는 문구와 전송할 값을 구별할 수 있습니다.",
  "summary": "사용자는 ‘서울’을 읽고 서버는 지역 코드 seoul을 받도록 설계할 수 있습니다. 표시 문구를 바꾸는 작업이 저장값까지 바꾸는지 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "html-label"
    },
    {
      "type": "related",
      "id": "html-radio"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "<select> HTML select element - HTML | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select",
      "checked": "2026-12-12",
      "scope": "옵션 표시와 제출 값"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "‘초급’의 value가 a입니다. 이름을 ‘입문’으로 바꿔도 값이 a로 남게 하려면 무엇을 유지해야 하나요?",
    "answer": "option의 value를 a로 유지해야 합니다. 값을 생략하고 문구에 의존하면 이름 변경이 제출 값에도 영향을 줍니다."
  }
}
---

교육장을 고르는 목록의 이름을 site로 지정하고 ‘본관’과 ‘별관’을 넣습니다. 본관의 option에는 value="main"을 둡니다. 사용자가 본관을 선택하면 서버는 site라는 이름으로 main을 받습니다.

다음 달에 본관 이름이 ‘중앙관’으로 바뀌어도 표시 문구만 바꾸면 전송되는 코드는 그대로입니다. 저장된 신청 기록과도 같은 코드로 대조할 수 있습니다.

반면 value를 생략한 일반 옵션은 옵션의 텍스트가 값으로 쓰입니다. 표시 문구를 번역한 직후에만 조회가 실패한다면 실제 제출 값을 먼저 비교해 봅니다.
