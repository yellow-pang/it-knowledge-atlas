---
{
  "id": "html-radio",
  "name": "라디오 버튼의 선택 그룹",
  "aliases": [
    "Radio Button"
  ],
  "tags": [
    "HTML 폼"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "라디오 버튼은 같은 그룹 안에서 한 가지 선택만 유지하는 입력 요소입니다.",
  "summary": "같은 폼에서 name을 공유하는 라디오 버튼은 하나를 고르면 앞의 선택이 풀립니다. 제출할 때는 선택된 항목의 value가 중요합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "html-fieldset"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "<input type=\"radio\"> HTML attribute value - HTML | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/radio",
      "checked": "2026-12-12",
      "scope": "선택 그룹과 value"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "문항 세 개가 각각 참과 거짓을 받습니다. 여섯 버튼에 name=\"answer\"를 주면 어떤 문제가 생기나요?",
    "answer": "한 폼의 여섯 버튼이 하나의 그룹이 되어 답을 한 개만 고를 수 있습니다. 문항마다 다른 name을 두고 그 안의 두 버튼만 공유합니다."
  }
}
---

배송 시간을 오전과 오후 중 고르고 포장 방식도 일반과 선물 중 고릅니다. 선물 포장을 누르는 순간 오전 선택이 사라졌다면 네 버튼의 name을 살펴봅니다.

모두 name="option"이면 같은 양식 안에서 하나의 선택 그룹으로 묶입니다. 화면에 테두리를 두 개 그려도 그룹이 나뉘지 않습니다.

시간에는 name="slot", 포장에는 name="wrap"을 줍니다. 오전의 value를 am, 선물의 value를 gift로 정하면 두 항목을 동시에 고를 수 있습니다. 제출 결과에 slot과 wrap이 모두 있는지 확인합니다.
