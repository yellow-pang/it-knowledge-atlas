---
{
  "id": "media-query",
  "name": "미디어 쿼리와 화면 너비",
  "aliases": [
    "Media Query"
  ],
  "tags": [
    "반응형 웹"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "미디어 쿼리는 화면 너비 같은 환경 조건이 맞을 때만 특정 스타일 규칙을 적용하는 CSS 기능입니다.",
  "summary": "같은 주소를 연 상태에서도 창 크기에 따라 메뉴를 다시 배치할 수 있습니다. 경곗값 그 자체가 어느 쪽에 드는지 검사합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "viewport-meta"
    },
    {
      "type": "related",
      "id": "css-selector"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Using media queries - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using",
      "checked": "2026-12-12",
      "scope": "너비 조건과 논리 연산"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "max-width 720픽셀 조건에서 719, 720, 721 중 어느 너비가 적용 대상인가요?",
    "answer": "719와 720입니다. max-width는 상한과 같은 값도 포함하며 721에서는 조건이 거짓입니다."
  }
}
---

기본 목차는 한 열입니다. 화면이 넓어지면 두 열을 쓰기 위해 @media (min-width: 600px) 안에 두 열을 만드는 규칙을 둡니다. 다른 규칙이 이를 덮지 않는다고 합시다.

뷰포트 너비가 599픽셀이면 기본 한 열이고 600픽셀부터 두 열입니다. min-width는 지정한 값도 포함합니다. 따라서 600보다 클 때만 바뀐다고 생각하면 한 지점에서 결과를 잘못 예측합니다.

창은 넓어도 목차가 좁은 옆 칸에 놓일 수 있습니다. 화면 너비는 그대로인 채 그 칸만 좁아졌다면 이 미디어 쿼리의 판정은 달라지지 않습니다.
