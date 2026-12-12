---
{
  "id": "grid-repeat",
  "name": "격자 열의 자동 반복",
  "aliases": [
    "auto-fit"
  ],
  "tags": [
    "CSS Grid"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "repeat의 자동 반복은 그리드에 들어갈 수 있는 트랙 수를 사용 가능한 공간과 지정한 크기로 정하는 방식입니다.",
  "summary": "auto-fill은 비어 있는 트랙도 유지하고 auto-fit은 배치 후 비어 있는 반복 트랙을 접습니다. 카드 수가 적을 때 차이가 잘 보입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "grid-gap"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "repeat() CSS function - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/repeat",
      "checked": "2026-12-12",
      "scope": "auto-fill과 auto-fit의 빈 트랙"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "네 열이 들어가는 폭 800에 카드 두 장, 간격 0, 각 열은 최소 200픽셀에서 1fr까지 자랍니다. 두 설정은 어떻게 다를까요?",
    "answer": "auto-fill은 200픽셀 열 네 개를 두고 둘을 비웁니다. auto-fit은 빈 열을 접어 카드 두 장이 400픽셀씩 씁니다."
  },
  "comparisonTable": {
    "caption": "600픽셀에 카드 두 장",
    "columns": [
      "설정",
      "빈 열의 폭",
      "카드 한 장"
    ],
    "rows": [
      [
        "auto-fill",
        "200",
        "200"
      ],
      [
        "auto-fit",
        "0",
        "300"
      ]
    ]
  }
}
---

폭 600픽셀에 최소 180픽셀, 최대 1fr인 열을 반복하고 간격을 0으로 둡니다. 최소 너비로 세 열은 들어가지만 네 열에는 720픽셀이 필요합니다.

한 칸씩 쓰는 카드가 두 장이라고 합시다. repeat(auto-fill, minmax(180px, 1fr))은 세 열을 유지합니다. 각 열은 200픽셀이 되고 마지막 한 칸은 비어 있습니다.

auto-fit으로 바꾸면 비어 있는 열은 폭이 사라집니다. 나머지 두 열이 300픽셀씩 차지합니다. 카드가 세 장 있으면 비는 열이 없으므로 두 설정에서 같은 결과가 나옵니다.
