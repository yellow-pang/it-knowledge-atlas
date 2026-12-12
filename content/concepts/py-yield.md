---
{
  "id": "py-yield",
  "name": "제너레이터 함수와 실행 재개",
  "aliases": [
    "Python yield",
    "Generator function"
  ],
  "tags": [
    "Python",
    "지연 계산"
  ],
  "domains": [
    "programming"
  ],
  "definition": "제너레이터 함수는 yield로 값을 하나 내준 뒤 실행을 멈췄다가 다음 요청이 오면 저장한 위치부터 이어서 계산하는 함수입니다.",
  "summary": "함수를 호출했을 때와 반환된 제너레이터에서 값을 요청했을 때를 구분합니다. 지역 변수는 중간에 멈추더라도 다음 요청까지 유지됩니다.",
  "relations": [
    {
      "id": "py-iterator",
      "type": "prerequisite"
    },
    {
      "id": "function-parameters-return",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Classes",
      "url": "https://docs.python.org/3/tutorial/classes.html",
      "checked": "2026-12-12",
      "scope": "yield에서 실행 상태를 저장하고 다음 요청에 재개하는 제너레이터"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "어떤 제너레이터가 x = 2, yield x, x = x * 3, yield x를 순서대로 실행합니다. 첫 값과 두 번째 값은 무엇이며 곱셈은 언제 실행되나요?",
    "answer": "처음에는 2이고 다음에는 6입니다. 첫 yield에서 멈춘 뒤 두 번째 값을 요청해야 곱셈부터 이어서 실행합니다."
  }
}
---

학습 시간 [5, 8, 2]를 받아 하루가 지날 때마다 누적 시간을 하나씩 보여 주는 제너레이터 함수를 만듭니다. 먼저 total을 0으로 두고 각 시간을 더한 다음 yield total을 실행합니다.

이 함수를 호출하면 순회할 제너레이터 객체가 생깁니다. 첫 next에서 5를 더해 내주고 멈춥니다. 다음 next는 total을 다시 0으로 만들지 않고 5에서 이어 가므로 8을 더한 13이 나옵니다.

마지막 요청으로 15를 받습니다. 그 뒤에는 더할 값이 없으므로 순회가 끝납니다. 만약 반복문 안에서 첫 합을 return으로 돌려줬다면 그때 함수가 끝나 뒤의 누적값을 차례대로 받을 수 없습니다.
