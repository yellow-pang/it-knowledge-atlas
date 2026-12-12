---
{
  "id": "image-picture",
  "name": "화면별 그림 구도 선택",
  "aliases": [
    "HTML picture"
  ],
  "tags": [
    "반응형 이미지"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "picture는 화면 조건이나 지원 형식에 따라 서로 다른 이미지 소스 집합을 제시하는 HTML 요소입니다.",
  "summary": "좁은 화면에서는 중요한 부분을 확대한 구도를 줄 수 있습니다. 조건을 앞에서부터 검사하므로 구체적인 조건과 기본 그림의 순서를 설계합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "image-sizes"
    },
    {
      "type": "related",
      "id": "alt-informative"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "<picture> HTML picture element - HTML | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture",
      "checked": "2026-12-12",
      "scope": "소스 조건과 기본 이미지"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "같은 풍경을 단순히 더 선명하게 보여 줄 때와 인물을 중심으로 다시 자를 때 후보를 어떻게 나눌까요?",
    "answer": "같은 구도의 해상도 차이는 srcset으로 표현합니다. 화면 조건에 따라 구도까지 달라지면 picture의 source로 분리할 수 있습니다."
  }
}
---

행사장 전체 사진에서 입구 위치를 알려 주려 합니다. PC에서는 주변 건물까지 보이면 찾아가기 쉽지만 작은 화면에 같은 구도를 축소하면 입구 표지판을 읽기 어렵습니다.

좁은 화면 조건을 가진 source에 입구를 확대한 사진을 둡니다. 뒤의 img에는 전체 사진과 ‘본관 오른쪽 파란 지붕 아래 입구’라는 대체 설명을 둡니다. 두 사진이 전하는 핵심은 같습니다.

폭 조건이 겹치면 먼저 맞는 소스가 선택될 수 있습니다. 작은 화면용 조건 앞에 모든 폭에 해당하는 소스를 두면 준비한 확대본까지 도달하지 못할 수 있습니다.
