---
{
  "id": "html-required",
  "name": "필수 입력 검증",
  "aliases": [
    "required"
  ],
  "tags": [
    "HTML 폼"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "HTML required는 지원하는 입력에 필수 값이 빠져 있으면 브라우저의 기본 양식 검증에서 제출을 막는 속성입니다.",
  "summary": "라디오 버튼에서는 하나의 응답을, 체크박스에서는 지정한 항목 자체의 선택을 요구합니다. ‘최소 하나’라는 말이 두 입력에서 다르게 작동합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "html-radio"
    },
    {
      "type": "prerequisite",
      "id": "html-checkbox"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "required HTML attribute - HTML | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/required",
      "checked": "2026-12-12",
      "scope": "값 누락과 필수 그룹"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "세 가지 관심 분야를 복수 선택하되 한 개 이상이면 충분합니다. 세 체크박스에 required를 붙이면 요구와 맞나요?",
    "answer": "세 개를 모두 선택해야 통과하므로 맞지 않습니다. 그룹에서 선택한 항목의 수가 한 개 이상인지 별도로 검사합니다."
  }
}
---

예약 시 이용 시간은 둘 중 하나를 고르고 두 가지 안내문은 각각 읽었다고 표시해야 합니다. 입력 네 곳에 모두 필수 표시를 붙여 보겠습니다.

같은 폼에서 같은 이름을 가진 라디오 버튼 중 하나에 required가 있으면 그 그룹에서 하나를 골라야 합니다. 다른 쪽 버튼을 골라도 조건을 충족합니다.

체크박스는 각각 검사합니다. 두 곳 모두 required라면 한 곳만 체크해서는 제출할 수 없습니다. 반대로 취미를 여러 개 허용하면서 하나 이상 고르라는 요구는 모든 칸을 필수로 만들면 지나치게 강해집니다.
