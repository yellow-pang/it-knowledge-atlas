---
{
  "id": "grid-gap",
  "name": "격자 간격과 바깥 여백",
  "aliases": [
    "Grid Gap"
  ],
  "tags": [
    "CSS Grid"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "gap은 그리드의 이웃한 행이나 열 사이에 확보하는 간격입니다.",
  "summary": "열이 세 개면 그 사이의 틈은 두 곳입니다. 화면 양끝에도 공간을 두려면 격자 사이와 경계 바깥을 따로 계산합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "grid-tracks"
    },
    {
      "type": "related",
      "id": "css-box"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "gap CSS property - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap",
      "checked": "2026-12-12",
      "scope": "행과 열 사이의 간격"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "너비 100픽셀인 카드 네 장을 한 줄에 놓고 열 간격을 20픽셀로 잡습니다. 양끝에도 각각 20픽셀을 비우려면 전체 너비는 얼마인가요?",
    "answer": "카드 400픽셀과 열 사이 세 곳 60픽셀, 양끝 40픽셀을 더해 500픽셀입니다. gap만 설정하면 양끝 여백은 생기지 않습니다."
  }
}
---

가로 640픽셀인 목록에 같은 폭의 카드 세 장을 한 줄로 놓습니다. 두 카드 사이에 20픽셀을 두고 양끝은 부모의 내용 영역 경계에 맞추려고 합니다.

열 간격에 20픽셀을 지정하면 틈은 두 곳이라 40픽셀이 필요합니다. 나머지 600픽셀을 세 열이 똑같이 쓰면 한 장은 200픽셀입니다. 각 카드 안의 내용은 그보다 작다고 가정합니다.

같은 폭에서 양끝에도 20픽셀을 비우려면 전체 공간 중 40픽셀을 더 떼어 내야 합니다. gap 하나로 바깥 가장자리까지 생긴다고 보고 계산하면 카드가 예상보다 넓어집니다.
