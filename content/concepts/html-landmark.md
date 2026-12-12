---
{
  "id": "html-landmark",
  "name": "페이지의 주요 영역",
  "aliases": [
    "Landmark"
  ],
  "tags": [
    "HTML"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "랜드마크는 보조 기술로 메뉴나 본문 같은 주요 영역에 바로 이동할 수 있게 하는 문서 구획입니다.",
  "summary": "메뉴가 반복되는 사이트에서는 영역 이름이 길잡이가 됩니다. 제목은 주제의 깊이를, 영역은 해당 부분의 역할을 알려 줍니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "html-heading"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Page Regions | Web Accessibility Initiative (WAI) | W3C",
      "url": "https://www.w3.org/WAI/tutorials/page-structure/regions/",
      "checked": "2026-12-12",
      "scope": "주요 영역과 탐색 영역의 이름"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "사이트 메뉴와 글의 목차에 같은 이름의 nav를 쓰면 어디가 불편할까요?",
    "answer": "영역 목록에서 목적을 구별하기 어렵습니다. 사이트 전체와 글 안의 이동을 구분하는 이름을 줍니다."
  }
}
---

강의 사이트의 모든 페이지에 과목 링크가 스무 개씩 있습니다. 다른 강의를 열 때마다 링크를 전부 지나야 본문을 들을 수 있다면 이동이 느립니다.

전체 과목을 고르는 부분은 nav, 현재 강의의 핵심 내용은 main으로 묶습니다. 보조 기술의 영역 탐색으로 주요 내용에 건너뛸 수 있습니다. 테두리를 두른 상자만으로는 역할이 전달되지 않습니다.

강의 안에 절을 고르는 nav도 있다면 ‘전체 과목’과 ‘이 강의 목차’처럼 다른 이름을 붙입니다. 영역 목록만 들어 보고 목적지를 고를 수 있는지 확인합니다.
