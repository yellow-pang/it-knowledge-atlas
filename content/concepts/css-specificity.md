---
{
  "id": "css-specificity",
  "name": "선택자의 명시도",
  "aliases": [
    "Specificity"
  ],
  "tags": [
    "CSS"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "CSS 명시도는 우선순위의 앞선 조건들이 같은 규칙 사이에서 어떤 선택자의 선언이 이길지 정하는 기준입니다.",
  "summary": "선택자 안의 ID, 클래스 계열, 요소 이름 수를 차례로 비교합니다. 단순히 문자가 더 길거나 파일 아래에 있다고 언제나 이기지는 않습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "css-selector"
    },
    {
      "type": "related",
      "id": "css-inheritance"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Specificity - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity",
      "checked": "2026-12-12",
      "scope": "가중치와 선언 순서"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "같은 계층의 일반 규칙에서 .box p와 .box .note가 한 문단을 직접 고릅니다. 어느 쪽의 글자색이 적용될까요?",
    "answer": ".box .note입니다. 둘 다 ID는 없고 클래스 수가 2 대 1이므로 요소 이름 수까지 비교할 필요가 없습니다."
  },
  "comparisonTable": {
    "caption": "앞선 조건이 같은 선택자 비교",
    "columns": [
      "선택자",
      "ID",
      "클래스",
      "요소 이름"
    ],
    "rows": [
      [
        "#help",
        "1",
        "0",
        "0"
      ],
      [
        ".menu .link",
        "0",
        "2",
        "0"
      ],
      [
        ".box p",
        "0",
        "1",
        "1"
      ]
    ]
  }
}
---

같은 작성자가 같은 계층에서 일반 규칙 두 개로 동일한 링크의 색을 정합니다. 먼저 #help가 파랑을, 뒤의 .menu .link가 빨강을 지정합니다. 두 조건 모두 링크에 일치합니다.

첫 선택자에는 ID가 한 개 있습니다. 두 번째에는 클래스가 두 개지만 ID가 없습니다. 맨 앞 비교에서 이미 차이가 나므로 파랑이 선택됩니다.

ID를 빼고 .menu .link와 .panel .link처럼 클래스 수까지 같다면 다른 우선 조건도 같을 때 뒤의 선언이 이깁니다. 이 비교는 두 규칙이 모두 해당 요소를 직접 선택할 때 적용됩니다.
