---
{
  "id": "grid-lines",
  "name": "격자선과 항목 배치",
  "aliases": [
    "Grid Column"
  ],
  "tags": [
    "CSS Grid"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "그리드의 격자선은 행과 열의 경계이며 항목의 시작과 끝을 지정하는 기준입니다.",
  "summary": "열이 세 개면 열을 나누는 선은 네 개입니다. 끝선 번호를 마지막으로 차지할 열 번호와 구별합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "grid-tracks"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "grid-column CSS property - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-column",
      "checked": "2026-12-12",
      "scope": "시작선·끝선·span"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "다섯 열에서 세 번째 열부터 끝까지 채우려면 시작선과 끝선은 몇 번이며 몇 칸인가요?",
    "answer": "3번에서 시작해 6번 선에서 끝납니다. 세 칸이므로 3 / span 3으로도 표현할 수 있습니다."
  }
}
---

왼쪽부터 번호를 매기는 가로쓰기 화면에 네 열을 만듭니다. 첫 열 왼쪽 선이 1번이고 마지막 열 오른쪽 선은 5번입니다. 카드 한 장을 두 번째와 세 번째 열에 걸치려 합니다.

카드에 grid-column을 2 / 4로 주면 2번 선에서 시작해 4번 선에서 끝납니다. 선 사이에 들어 있는 열은 두 개입니다. 4번 열은 비워 둘 수 있습니다.

시작점부터 몇 칸을 차지할지가 중요하면 2 / span 2라고 써도 됩니다. 열을 하나 늘린 뒤에도 카드의 끝을 마지막 경계에 맞춰야 한다면 명시한 격자의 끝선인 -1을 활용할 수 있습니다.
