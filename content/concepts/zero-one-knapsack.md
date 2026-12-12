---
{
  "id": "zero-one-knapsack",
  "name": "0-1 배낭 문제",
  "aliases": [
    "0-1 knapsack",
    "한 번씩 선택하는 배낭 문제"
  ],
  "tags": [
    "알고리즘",
    "동적 계획법"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "0-1 배낭 문제는 정해진 무게 한도 안에서 각 물건을 한 번씩만 고를 수 있을 때 가치의 합을 최대화하는 문제입니다.",
  "summary": "이번 물건을 넣는 경우에는 그 물건을 고려하기 전의 표에서 남은 용량의 답을 가져옵니다.",
  "relations": [
    {
      "id": "tabulation",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Knapsack Problem - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/dynamic_programming/knapsack.html",
      "checked": "2026-12-12",
      "scope": "각 물건을 한 번만 고르는 점화식과 일차원 표에서 용량을 역순으로 갱신하는 이유"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "용량 6에 무게 3, 가치 7인 물건 하나만 있습니다. 계산 결과가 14이면 어떤 조건이 깨졌을까요?",
    "answer": "같은 물건을 두 번 넣었습니다. 한 번만 선택할 수 있다면 공간이 남아도 최고 가치는 7입니다."
  },
  "comparisonTable": {
    "caption": "현재 물건을 고려할 때의 선택",
    "columns": [
      "선택",
      "이전 단계에서 읽는 용량",
      "추가 가치"
    ],
    "rows": [
      [
        "넣지 않음",
        "현재 용량",
        "0"
      ],
      [
        "넣음",
        "현재 용량에서 무게를 뺀 값",
        "현재 물건의 가치"
      ]
    ]
  }
}
---

배낭은 4kg까지 담습니다. A는 2kg에 가치 3, B는 3kg에 가치 4입니다. 둘 다 넣으면 5kg이라 한도를 넘고, 둘 중 하나만 고르면 B의 4가 최선입니다.

용량별 최고 가치를 한 줄의 표로 관리해 봅시다. A를 처리하며 작은 용량부터 갱신하면 2kg 자리에는 3이 기록됩니다. 이어 4kg 자리에서 2kg의 값 3에 A의 가치 3을 보태 6을 만들면 같은 A를 두 번 고른 셈입니다.

큰 용량부터 거꾸로 갱신하면 더 작은 용량의 자리는 아직 이전 단계의 값입니다. 이 순서가 한 번만 고른다는 조건을 지킵니다. 같은 상품을 여러 개 골라도 되는 문제와는 갱신 방향이 달라집니다.
