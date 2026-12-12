---
{
  "id": "jest-partial",
  "name": "부분 조건을 이용한 검증",
  "aliases": [
    "objectContaining"
  ],
  "tags": [
    "Jest"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "부분 일치 검증은 객체나 배열에서 이번 동작에 필요한 조건을 골라 만족하는지 확인합니다.",
  "summary": "Jest의 objectContaining은 특정 속성을, arrayContaining은 필요한 항목이 포함되는지를 확인합니다. 추가된 값이 없어야 하는 경우에는 별도 검사가 필요합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "jest-equality"
    },
    {
      "type": "related",
      "id": "api-response-model"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Expect · Jest",
      "url": "https://jestjs.io/docs/expect",
      "checked": "2026-12-12",
      "scope": "객체와 배열 부분 일치"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "추천 목록에 A와 B가 포함됐지만 C도 들어왔습니다. arrayContaining으로 A와 B만 검사하면 초과를 잡을 수 있을까요?",
    "answer": "두 항목이 있으므로 통과할 수 있습니다. 정확히 두 건이어야 한다면 길이나 전체 배열도 함께 확인합니다."
  }
}
---

가입 성공 응답에는 사용자 번호, 이름, 가입 시각이 들어옵니다. 이름 앞뒤 공백을 제거하는 기능을 시험하는데 매번 달라지는 시각을 고정값으로 비교하면 관련 없는 이유로 실패합니다.

expect.objectContaining에 정리된 이름을 조건으로 넣어 결과를 비교합니다. 번호의 자료형이 계약에 포함되면 그 조건도 함께 넣을 수 있습니다. 이름 검사를 통과했다고 응답 전체를 검증한 것은 아닙니다.

허용한 필드만 반환해야 하는 공개 API에서는 불필요한 내부 항목이 추가돼도 부분 일치가 통과합니다. 이 경우에는 실제 키 목록까지 비교하는 검사를 둡니다.
