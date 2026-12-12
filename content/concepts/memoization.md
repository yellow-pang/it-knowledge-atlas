---
{
  "id": "memoization",
  "name": "메모이제이션",
  "aliases": [
    "Memoization",
    "하향식 동적 계획법"
  ],
  "tags": [
    "알고리즘",
    "동적 계획법"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "메모이제이션은 같은 작은 문제를 다시 풀게 될 때 이전에 계산해 저장한 답을 찾아 쓰는 방법입니다.",
  "summary": "어떤 정보가 같아야 답도 같은지를 정하고 그 정보를 저장소의 키로 사용합니다.",
  "relations": [
    {
      "id": "dictionary",
      "type": "prerequisite"
    },
    {
      "id": "function-parameters-return",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Introduction to Dynamic Programming - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/dynamic_programming/intro-to-dp.html",
      "checked": "2026-12-12",
      "scope": "재귀 호출의 중복 하위 문제를 저장하고 재사용하는 하향식 계산"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "점수 합이 같은 두 상황에서 남은 기회가 다릅니다. 앞으로 얻을 수 있는 최고 점수를 지금 점수만으로 저장해도 될까요?",
    "answer": "남은 기회에 따라 가능한 행동이 달라진다면 안 됩니다. 같은 키로 다른 문제의 답을 재사용하지 않도록 기회 수도 포함합니다."
  }
}
---

계단을 한 번에 한 칸 또는 두 칸씩 오릅니다. 네 칸을 오르는 방법 수를 구하려면 첫걸음 뒤로 세 칸이 남는 경우와 두 칸이 남는 경우를 더합니다. 세 칸이 남는 경우에서도 두 칸의 답이 다시 필요합니다.

남은 칸 수가 0이면 도착한 한 가지, 1이어도 한 가지입니다. 두 칸의 답 2를 저장해 두고 재사용하면 세 칸은 3, 네 칸은 5가 됩니다. 각 크기에서 처음 한 번만 두 답을 더합니다.

단, 바로 직전에 두 칸을 뛰었을 때 연속으로 두 칸을 뛰지 못하게 하면 같은 두 칸이 남아도 답이 달라집니다. 이때는 남은 칸 수와 직전 걸음의 종류를 함께 키에 넣어야 합니다.
