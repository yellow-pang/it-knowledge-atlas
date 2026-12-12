---
{
  "id": "css-box-sizing",
  "name": "상자 너비의 계산 기준",
  "aliases": [
    "Box Sizing"
  ],
  "tags": [
    "CSS"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "box-sizing은 CSS의 width와 height가 내용 영역만 가리키는지 테두리까지 포함하는지 정하는 속성입니다.",
  "summary": "같은 너비를 지정한 두 칸에 여백을 추가해도 한쪽만 화면을 넘을 수 있습니다. 지정한 수에서 안쪽 여백을 빼는지 밖에 더하는지 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "css-box"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "box-sizing CSS property - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-sizing",
      "checked": "2026-12-12",
      "scope": "content-box와 border-box"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "width 180픽셀에 양옆 padding 10픽셀씩이고 테두리가 없습니다. 두 방식의 내용 너비는 얼마인가요?",
    "answer": "content-box는 180픽셀입니다. border-box는 20픽셀을 안에서 쓰므로 160픽셀입니다."
  },
  "comparisonTable": {
    "caption": "같은 width 300픽셀 비교",
    "columns": [
      "기준",
      "내용",
      "테두리까지"
    ],
    "rows": [
      [
        "content-box",
        "300",
        "334"
      ],
      [
        "border-box",
        "266",
        "300"
      ]
    ]
  }
}
---

가로 공간이 300픽셀인 곳에 별도 크기 제한이 없는 상자를 놓습니다. width는 300픽셀, 좌우 padding은 16픽셀씩, 테두리는 양쪽에 1픽셀씩입니다.

content-box라면 내용이 300픽셀입니다. 여기에 32와 2가 더해져 테두리까지는 334픽셀이 필요합니다. border-box라면 같은 34픽셀을 너비 안에서 쓰므로 내용은 266픽셀입니다.

두 경우 모두 바깥 여백은 계산 밖입니다. border-box로 고쳐도 오른쪽에 10픽셀의 바깥 여백을 따로 요구하면 300픽셀 안에 모든 공간이 들어가는 것은 아닙니다.
