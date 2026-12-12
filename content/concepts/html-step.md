---
{
  "id": "html-step",
  "name": "숫자 입력의 허용 간격",
  "aliases": [
    "step"
  ],
  "tags": [
    "HTML 폼"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "숫자 입력의 step은 기준값에서 일정한 간격으로 떨어진 값만 유효하게 만드는 조건입니다.",
  "summary": "배수인지 따질 때 출발점을 먼저 봅니다. 최소값이 지정됐다면 보통 그 값이 간격을 세는 기준입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "html-required"
    },
    {
      "type": "related",
      "id": "floor-division-modulo"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "step HTML attribute - HTML | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/step",
      "checked": "2026-12-12",
      "scope": "간격 계산의 기준과 유효한 값"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "min이 4, step이 3, max가 12인 숫자 입력입니다. 9, 10, 13 중 어떤 값이 유효하고 나머지는 왜 실패하나요?",
    "answer": "10만 유효합니다. 9는 4와의 차이가 5라 간격에 맞지 않습니다. 13은 간격에 맞지만 최대값을 넘습니다."
  }
}
---

간식 묶음을 최소 3개부터 두 개씩 더 주문할 수 있습니다. 숫자 입력에 min="3", step="2", max="10"을 지정합니다. 가능한 수량을 직접 나열하면 3, 5, 7, 9입니다.

10은 최대값을 넘지 않았지만 기준값 3과의 차이 7이 2의 배수가 아닙니다. 따라서 범위 검사와 간격 검사 가운데 하나만 통과합니다.

입력 창에 10을 타이핑할 수 있다는 사실은 유효하다는 뜻이 아닙니다. 직접 입력 후 validity.stepMismatch를 확인하면 간격이 맞지 않는지 볼 수 있습니다. 음수가 아닌 정수만 허용할 때도 하한을 함께 확인합니다.
