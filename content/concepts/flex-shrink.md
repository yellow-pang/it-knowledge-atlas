---
{
  "id": "flex-shrink",
  "name": "부족한 공간의 배분",
  "aliases": [
    "Flex Shrink"
  ],
  "tags": [
    "Flexbox"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "flex-shrink는 주축의 공간이 부족할 때 각 플렉스 항목의 기준 크기와 함께 축소량을 결정하는 계수입니다.",
  "summary": "같은 축소 계수를 준 두 항목도 처음 크기가 다르면 다른 양을 내놓습니다. 줄어들 수 있는 최솟값도 결과에 영향을 줍니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "flex-basis"
    },
    {
      "type": "compare",
      "id": "flex-grow"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "flex-shrink CSS property - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-shrink",
      "checked": "2026-12-12",
      "scope": "기준 크기와 축소 계수"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "두 항목의 기준 너비가 200과 100이고 축소 계수는 1과 2입니다. 다른 제약 없이 40이 부족하면 얼마나 줄일까요?",
    "answer": "두 가중치가 모두 200이므로 각각 20을 줄입니다. 최종 너비는 180과 80입니다."
  }
}
---

한 줄에 기준 너비 300픽셀과 100픽셀인 항목을 놓습니다. 부모의 폭은 320픽셀입니다. 다른 여백은 없고 두 항목 모두 충분히 줄어들 수 있습니다.

80픽셀이 부족합니다. 각 축소 계수가 1이면 기준 크기에 각각 1을 곱한 300과 100을 가중치로 사용합니다. 첫 항목은 60, 둘째는 20을 줄여 최종 폭은 240과 80입니다.

만약 첫 항목 안에 줄바꿈할 수 없는 긴 단어가 있다면 자동 최소 크기 때문에 계산대로 줄어들지 않을 수 있습니다. 그때는 항목의 최소 너비와 텍스트 줄바꿈 조건도 확인합니다.
