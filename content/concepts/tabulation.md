---
{
  "id": "tabulation",
  "name": "상향식 동적 계획법",
  "aliases": [
    "Tabulation",
    "Bottom-up dynamic programming"
  ],
  "tags": [
    "알고리즘",
    "동적 계획법"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "상향식 동적 계획법은 답을 바로 아는 작은 상태에서 출발해 이미 구한 값으로 더 큰 상태의 답을 채웁니다.",
  "summary": "계산 순서와 이전 값이 마지막으로 쓰이는 시점을 알면 표 전체를 보관하지 않아도 됩니다.",
  "relations": [
    {
      "id": "memoization",
      "type": "prerequisite"
    },
    {
      "id": "array",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Introduction to Dynamic Programming - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/dynamic_programming/intro-to-dp.html",
      "checked": "2026-12-12",
      "scope": "기저 상태부터 의존 순서대로 채우는 표와 필요한 일부 상태만 보존하는 최적화"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "각 날짜의 값이 바로 전날 값과 사흘 전 값의 합입니다. 최근 두 날짜만 보관하면 다음 값을 계산할 수 있을까요?",
    "answer": "사흘 전의 값이 빠집니다. 바깥에서 다시 읽지 않으려면 적어도 최근 세 날짜의 값을 유지해야 합니다."
  }
}
---

폭이 2인 바닥을 길이 1과 2인 변을 가진 직사각형 타일로 빈틈없이 채웁니다. 길이가 n인 바닥에서 맨 왼쪽을 한 줄로 채우면 길이 n-1이 남고, 옆으로 누운 타일 두 장을 포개면 n-2가 남습니다.

길이 0에는 아무것도 놓지 않는 한 가지, 길이 1에는 한 가지 방법이 있습니다. 이 두 수를 먼저 적고 길이 2부터 앞의 두 수를 더하면 2, 3, 5, 8이 되어 길이 5의 답은 8입니다.

마지막 방법 수만 필요하면 직전 두 값만 가지고 계산할 수 있습니다. 더하기 전에 오래된 값을 새 값으로 덮으면 같은 수를 두 번 쓸 수 있으므로 갱신 순서를 조심합니다. 이전 길이의 답도 보여 줘야 한다면 표를 남기는 편이 편리합니다.
