---
{
  "id": "html-fieldset",
  "name": "관련 입력 묶음과 범례",
  "aliases": [
    "Fieldset"
  ],
  "tags": [
    "HTML 폼"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "fieldset은 관련 있는 입력을 하나로 묶고 legend는 그 묶음에 공통된 질문이나 이름을 붙입니다.",
  "summary": "‘예’와 ‘아니요’가 반복되는 설문에서 선택지만 읽으면 답할 수 없습니다. 묶음의 질문과 개별 선택지의 이름을 구별합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "html-label"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Grouping Controls | Web Accessibility Initiative (WAI) | W3C",
      "url": "https://www.w3.org/WAI/tutorials/forms/grouping/",
      "checked": "2026-12-12",
      "scope": "fieldset과 legend"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "오전과 오후 수업마다 ‘참석’, ‘불참’을 고릅니다. 범례와 개별 레이블에는 무엇을 적을까요?",
    "answer": "오전 수업과 오후 수업을 각 묶음의 범례로 두고, 개별 레이블에는 참석 또는 불참을 적습니다."
  }
}
---

배송지와 청구지에 ‘우편번호’, ‘기본 주소’, ‘상세 주소’가 한 번씩 나옵니다. 화면에서는 좌우 두 칸에 놓였지만 좁은 화면에서 세로로 이어지면 구별이 어렵습니다.

배송 정보 세 칸을 fieldset으로 감싸고 첫머리의 legend에 ‘배송지’를 씁니다. 청구지에도 같은 구조를 만듭니다. 각 입력에는 어떤 주소 항목인지 label을 따로 연결합니다.

이제 묶음 이름은 어디의 주소인지, 입력 이름은 어느 부분인지 설명합니다. 너무 긴 설명을 범례에 모두 넣으면 반복해서 들을 때 불편할 수 있어 짧게 정합니다.
