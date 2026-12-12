---
{
  "id": "aria-live",
  "name": "변경 내용을 알리는 영역",
  "aliases": [
    "aria-live"
  ],
  "tags": [
    "웹 접근성"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "aria-live는 초점을 옮기지 않고도 영역의 변경을 보조 기술에 어떤 우선순위로 알릴지 지정합니다.",
  "summary": "일반적인 결과 안내는 polite로 듣던 내용을 마친 뒤 전달할 수 있게 합니다. 즉시 알려야 할 중대한 변화에만 assertive를 검토합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "dom-text"
    },
    {
      "type": "related",
      "id": "keyboard-order"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "ARIA: aria-live attribute - ARIA | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live",
      "checked": "2026-12-12",
      "scope": "갱신 공지 우선순위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "다운로드 진행률이 1%씩 바뀔 때마다 긴급히 알리면 어떤 문제가 생길까요?",
    "answer": "현재 듣고 있는 안내를 자주 끊을 수 있습니다. 의미 있는 단계나 완료 시점에 짧은 상태를 알리는 편이 낫습니다."
  }
}
---

상품 검색란에 글자를 입력할 때마다 아래 결과 수가 바뀝니다. 눈으로는 변화가 보이지만 입력란에 초점을 둔 화면 읽기 프로그램 사용자는 검색이 끝났는지 모를 수 있습니다.

빈 상태 영역에 먼저 aria-live="polite"를 지정합니다. 검색이 끝나면 ‘조건에 맞는 상품 8개’처럼 짧은 문구를 그 안에 넣습니다. 내용을 듣기 위해 입력 위치를 바꿀 필요가 없습니다.

목록 전체를 알림 영역으로 만들면 항목마다 가격과 설명이 연달아 읽힐 수 있습니다. 입력 중간의 결과까지 모두 알리지 말고 최신 요청이 완료된 때에 요약을 갱신합니다.
