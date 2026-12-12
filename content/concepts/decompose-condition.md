---
{
  "id": "decompose-condition",
  "name": "조건문 분해",
  "aliases": [
    "Decompose Conditional"
  ],
  "tags": [
    "리팩터링"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "조건문 분해는 길고 복잡한 조건과 각 분기의 동작을 목적이 드러나는 함수로 나누는 기법입니다.",
  "summary": "어느 규칙을 적용할지 정하는 판단과 규칙에 따라 수행할 계산을 구분합니다. 판단의 경계에서 결과가 그대로인지 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "extract-function"
    },
    {
      "type": "related",
      "id": "decision-table-testing"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Decompose Conditional",
      "url": "https://refactoring.com/catalog/decomposeConditional.html",
      "checked": "2026-12-12",
      "scope": "조건과 분기 본문 추출"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "할인 대상 판정과 결제액 계산이 각각 긴 조건문에 뒤섞여 있습니다. 분해 후 무엇을 별도로 시험할 수 있을까요?",
    "answer": "금액과 회원 조건이 경계에 걸릴 때의 자격 판정과 할인 대상이 확정된 뒤의 금액 계산을 나누어 확인할 수 있습니다."
  }
}
---

전기 요금을 계산할 때 날짜가 6월 1일 이상이고 9월 1일 미만이면 여름 단가를 쓰고 그 밖에는 기본 단가를 씁니다. 날짜 비교와 요금 계산까지 한곳에 섞여 요금표와 대조하기 어렵습니다.

날짜를 받아 여름 요금 기간인지 답하는 함수와 기간별 요금 계산 함수를 나눕니다. 호출부는 여름 기간이면 여름 요금을, 그 외에는 일반 요금을 계산한다는 규칙을 드러냅니다.

함수 이름만 믿고 넘어가지 않습니다. 5월 31일, 6월 1일, 8월 31일, 9월 1일에 적용되는 단가를 기존 결과와 비교하면 날짜를 포함하는 쪽이 뒤집혔는지 알 수 있습니다.
