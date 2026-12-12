---
{
  "id": "guard-clauses",
  "name": "보호 절을 이용한 조기 반환",
  "aliases": [
    "Guard Clauses"
  ],
  "tags": [
    "리팩터링"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "보호 절은 더 진행할 수 없는 조건을 앞에서 확인하고 즉시 결과를 반환해 주된 처리 흐름을 드러냅니다.",
  "summary": "중첩된 분기를 펴기 전에 조건이 동시에 참일 때 어떤 결과가 우선하는지 확인합니다. 반환 전에 해야 할 정리 작업도 보존합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "refactoring"
    },
    {
      "type": "related",
      "id": "decompose-condition"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Replace Nested Conditional with Guard Clauses",
      "url": "https://refactoring.com/catalog/replaceNestedConditionalWithGuardClauses.html",
      "checked": "2026-12-12",
      "scope": "중첩된 예외 분기 정리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "만료됐고 이미 사용한 쿠폰에는 항상 ‘사용 완료’를 보여 줘야 합니다. 두 보호 절 중 무엇을 먼저 둘까요?",
    "answer": "이미 사용했는지 먼저 확인합니다. 만료 검사를 먼저 하고 반환하면 두 조건이 함께 맞을 때 만료 안내가 나옵니다."
  }
}
---

강좌 신청에서 로그인이 안 됐으면 로그인 안내, 이미 신청했다면 기존 신청서, 정원이 찼다면 대기 안내를 보여 줍니다. 모두 통과한 경우에만 새 신청서를 만듭니다.

각 예외 조건을 순서대로 검사해 해당 결과를 곧바로 돌려줍니다. 맨 아래에는 모든 조건을 통과했을 때 실행하는 새 신청 처리만 남아 중첩된 블록을 따라갈 필요가 줄어듭니다.

이미 신청한 사람이 정원 마감 뒤에 들어올 수 있습니다. 마감 검사를 먼저 해 버리면 원래 볼 수 있던 신청서가 가려집니다. 순서를 바꿀 때는 조건이 겹치는 사례도 시험합니다.
