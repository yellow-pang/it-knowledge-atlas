---
{
  "id": "css-box",
  "name": "CSS 박스 모델",
  "aliases": [
    "Box Model"
  ],
  "tags": [
    "CSS"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "CSS 박스 모델은 요소가 차지하는 공간을 내용, 안쪽 여백, 테두리, 바깥 여백으로 나눠 설명합니다.",
  "summary": "배경을 넓히고 싶을 때와 이웃 요소를 밀어내고 싶을 때 손댈 부분이 다릅니다. 먼저 어느 경계까지 잴지 정합니다.",
  "relations": [
    {
      "type": "related",
      "id": "css-selector"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Introduction to the CSS box model - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Introduction",
      "checked": "2026-12-12",
      "scope": "내용·안쪽 여백·테두리·바깥 여백"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "내용 100픽셀에 좌우 안쪽 여백 8픽셀씩, 테두리 1픽셀씩, 바깥 여백 4픽셀씩입니다. 테두리까지와 여백까지의 너비는 각각 얼마인가요?",
    "answer": "테두리까지는 100에 16과 2를 더한 118픽셀입니다. 양쪽 바깥 여백까지 포함하면 126픽셀입니다."
  }
}
---

배너의 내용 너비는 200픽셀입니다. 양쪽에 안쪽 여백을 12픽셀씩 더하고 테두리를 2픽셀씩 넣었습니다. 테두리 바깥선 사이의 너비는 200에 24와 4를 더한 228픽셀입니다.

좌우에 바깥 여백도 10픽셀씩 확보하면 이 배너를 놓는 데 필요한 가로 공간은 248픽셀입니다. 바깥 여백은 배너의 배경색이 칠해지는 영역 밖입니다.

글자가 테두리에 붙었다면 안쪽 여백을, 배너 두 개가 붙었다면 바깥 여백이나 부모의 간격을 살핍니다. 개발자 도구의 상자 그림에서 값을 하나씩 바꾸며 어느 선이 옮겨 가는지 봅니다.
