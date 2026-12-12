---
{
  "id": "js-math-round",
  "name": "Math.round의 중간값 처리",
  "aliases": [
    "JavaScript 반올림",
    "Math.round"
  ],
  "tags": [
    "JavaScript",
    "반올림"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Math.round는 가장 가까운 정수를 선택하고 두 정수가 똑같이 가까우면 더 큰 쪽을 고릅니다.",
  "summary": "음수에서 정확히 절반에 걸치는 값을 어떤 정수로 바꾸는지 확인하면 반올림 규칙을 구별할 수 있습니다.",
  "relations": [
    {
      "id": "js-float-tolerance",
      "type": "prerequisite"
    },
    {
      "id": "floor-division-modulo",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Math.round",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/round",
      "checked": "2026-12-12",
      "scope": "두 정수에서 같은 거리에 있을 때의 선택과 음의 0"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "-1.5와 1.5를 각각 Math.round한 다음 합하면 0일까요?",
    "answer": "각각 -1과 2가 되어 합은 1입니다. 먼저 두 수를 더한 다음 반올림하면 0입니다."
  }
}
---

평소 기온에서 얼마나 달라졌는지 정수로 표시합니다. 2.5도 상승은 2와 3에서 거리가 같아 Math.round(2.5)가 3을 돌려줍니다. 2.5도 하강은 -2.5로 입력합니다.

-2.5에서 이웃한 두 정수는 -3과 -2입니다. 더 큰 쪽은 -2이므로 Math.round(-2.5)의 결과는 -2입니다. 절댓값에서 먼저 반올림하고 나중에 부호를 붙였다면 -3을 얻어 서로 다른 수를 표시합니다.

-2.6은 거리가 같지 않아 가까운 -3을 고릅니다. 양수와 음수가 모두 있는 자료라면 절반인 사례와 절반을 조금 벗어난 사례를 함께 시험해야 계산 규칙을 확인할 수 있습니다.
