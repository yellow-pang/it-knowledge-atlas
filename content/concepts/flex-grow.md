---
{
  "id": "flex-grow",
  "name": "여유 공간의 배분",
  "aliases": [
    "Flex Grow"
  ],
  "tags": [
    "Flexbox"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "flex-grow는 주축에 공간이 남을 때 각 플렉스 항목이 그 공간을 받는 비율을 정하는 계수입니다.",
  "summary": "계수가 두 배이면 추가로 받는 양이 두 배가 될 수 있습니다. 처음부터 갖고 있던 크기까지 두 배가 된다는 뜻은 아닙니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "flex-basis"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "flex-grow CSS property - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-grow",
      "checked": "2026-12-12",
      "scope": "양의 여유 공간 배분 비율"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "기준 너비가 60과 140이고 추가 공간이 100입니다. 제한 없이 증가 계수가 둘 다 1이면 최종 너비는 얼마인가요?",
    "answer": "추가 공간을 50씩 받습니다. 처음 크기에 더하면 110과 190이므로 같아지지 않습니다."
  },
  "comparisonTable": {
    "caption": "추가 240픽셀 나누기",
    "columns": [
      "항목",
      "기준",
      "추가",
      "결과"
    ],
    "rows": [
      [
        "첫째",
        "100",
        "80",
        "180"
      ],
      [
        "둘째",
        "160",
        "160",
        "320"
      ]
    ]
  }
}
---

가로 폭 500픽셀에 기준 너비가 각각 100과 160픽셀인 두 항목이 있습니다. 간격과 여백은 없고 최대 너비에도 걸리지 않습니다. 남은 공간은 240픽셀입니다.

증가 계수를 1과 2로 주면 240을 세 몫으로 나눠 한 몫에 80픽셀입니다. 첫 항목은 80, 두 번째 항목은 160을 받습니다. 기준 너비에 더하면 180과 320픽셀입니다.

계수만 보고 전체 폭을 처음부터 1 대 2로 나눈 값과 다릅니다. 한쪽에 최대 크기가 있다면 더 늘릴 수 없는 항목을 제외하고 남은 폭을 다시 분배할 수도 있습니다.
