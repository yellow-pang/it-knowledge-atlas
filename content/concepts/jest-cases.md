---
{
  "id": "jest-cases",
  "name": "표 기반 매개변수 테스트",
  "aliases": [
    "test.each"
  ],
  "tags": [
    "테스트 격리"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "test.each는 입력과 기대 결과를 표로 제공해 같은 검사 절차를 사례별 테스트로 실행합니다.",
  "summary": "무엇이 달라지는지 표의 열에 드러냅니다. 사례마다 이름을 구별하면 어느 경계에서 실패했는지 바로 확인할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "boundary-value-analysis"
    },
    {
      "type": "related",
      "id": "jest-equality"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Globals · Jest",
      "url": "https://jestjs.io/docs/api",
      "checked": "2026-12-12",
      "scope": "사례별 입력과 독립 실행"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "최소 구매 수량이 5개입니다. 정상 수량 10과 20만 검사할 때보다 어떤 세 행을 넣으면 경계 오류를 찾기 좋을까요?",
    "answer": "4는 거절, 5와 6은 허용하는 사례를 넣습니다. 정확히 5일 때 허용되는지 따로 확인해야 합니다."
  }
}
---

무료 배송 기준이 3만 원 이상입니다. 29,999원은 유료, 30,000원과 30,001원은 무료라고 세 행을 만듭니다. 각각 금액과 예상 배송비를 넣습니다.

test.each에 이 행들을 넘겨 각 금액으로 배송비를 계산하고 기대값과 비교합니다. 이름에 금액을 표시하면 기준과 같은 경우에만 실패했을 때 ‘초과’와 ‘이상’을 혼동했는지 짐작할 수 있습니다.

기대값을 실제 함수와 같은 조건식으로 계산하면 잘못된 조건까지 그대로 재현해 모두 통과할 수 있습니다. 표에는 요구사항에서 직접 확인한 결과를 적습니다. 절차가 전혀 다른 사례는 무리하게 한 표에 넣지 않습니다.
