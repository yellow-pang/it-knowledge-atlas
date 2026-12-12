---
{
  "id": "consolidate-condition",
  "name": "조건식 통합",
  "aliases": [
    "Consolidate Conditional Expression"
  ],
  "tags": [
    "리팩터링"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "조건식 통합은 여러 조건에서 같은 결과를 내는 분기들을 의미가 같은 하나의 판단으로 묶는 기법입니다.",
  "summary": "어느 하나만 성립해도 되는지 모두 충족해야 하는지 구분합니다. 조건을 계산하는 동안 상태가 바뀐다면 실행 순서와 생략 여부도 중요합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "guard-clauses"
    },
    {
      "type": "related",
      "id": "decision-table-testing"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Consolidate Conditional Expression",
      "url": "https://refactoring.com/catalog/consolidateConditionalExpression.html",
      "checked": "2026-12-12",
      "scope": "결과가 같은 조건식의 결합"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "두 검사가 모두 통과해야 출입할 수 있습니다. 거절 조건을 하나로 쓸 때 실패 두 개를 모두 요구해도 될까요?",
    "answer": "하나만 실패해도 통과할 수 없습니다. 거절은 첫 검사 실패 또는 둘째 검사 실패로 묶어야 합니다."
  }
}
---

반품 기간이 지났을 때도, 이미 환불한 상품일 때도 반품 가능 여부는 거짓입니다. 두 조건에서 같은 거짓을 반환하고 다른 처리가 없다면 둘 중 하나라도 맞을 때 거절하는 판단으로 묶을 수 있습니다.

이를 ‘반품할 수 없는가’라는 함수로 분리하면 호출부는 긴 비교 대신 질문을 읽습니다. 각 조건만 참인 경우, 둘 다 참인 경우, 둘 다 거짓인 경우를 확인합니다.

시간이 지나면 ‘기간 만료’, 이미 환불했으면 ‘중복 신청’이라는 서로 다른 안내가 필요해질 수도 있습니다. 거짓이라는 결과가 같아도 사유나 기록이 달라야 한다면 그 차이를 없애면 안 됩니다.
