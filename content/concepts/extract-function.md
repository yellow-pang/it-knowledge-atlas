---
{
  "id": "extract-function",
  "name": "함수 추출",
  "aliases": [
    "Extract Function"
  ],
  "tags": [
    "리팩터링"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "함수 추출은 함께 한 가지 목적을 이루는 문장들을 별도 함수로 옮기고 원래 위치에서 그 함수를 부르는 기법입니다.",
  "summary": "함수 이름으로 작업의 이유를 드러냅니다. 외부에서 필요한 값과 호출 뒤 달라져야 할 값이 무엇인지 먼저 찾습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "refactoring"
    },
    {
      "type": "compare",
      "id": "extract-variable"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Extract Function",
      "url": "https://refactoring.com/catalog/extractFunction.html",
      "checked": "2026-12-12",
      "scope": "의미 있는 코드 단위의 분리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "새 함수가 바깥의 누적값을 읽고 다시 고칩니다. 숨은 의존을 줄이려면 어떤 입출력을 검토할까요?",
    "answer": "처음 누적값과 필요한 항목을 인수로 받고 바뀐 값을 반환할 수 있는지 봅니다. 호출부에서 결과를 반영해야 합니다."
  }
}
---

청구서를 만드는 코드에서 상품마다 단가와 수량을 곱해 합계에 더하는 반복문이 나옵니다. 그 뒤에는 세금 계산과 인쇄가 이어집니다. 전체 흐름을 보려면 반복문의 의미부터 해석해야 합니다.

반복문과 합계 초기화를 ‘상품 합계 계산’ 함수로 옮깁니다. 상품 목록을 입력으로 받고 계산한 합계를 반환합니다. 호출부에는 합계 계산과 세금 계산, 인쇄라는 순서가 남습니다.

원래 반복문에서 적립금도 갱신했다면 합계만 반환해서는 동작이 달라집니다. 추출 전에 바깥에서 읽고 쓰던 값을 표시하고 빈 목록과 여러 상품을 넣어 변경 전후 결과를 비교합니다.
