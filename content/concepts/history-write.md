---
{
  "id": "history-write",
  "name": "탐색 기록 추가와 교체",
  "aliases": [
    "pushState",
    "replaceState"
  ],
  "tags": [
    "브라우저 기록"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "pushState는 현재 문서의 탐색 기록에 항목을 추가하고 replaceState는 현재 항목을 고칩니다.",
  "summary": "화면 상태마다 뒤로 가기 한 번이 무엇을 뜻해야 하는지 정합니다. 두 메서드 모두 호출만으로 새 문서를 불러오지는 않습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "url-parameters"
    },
    {
      "type": "related",
      "id": "history-restore"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Working with the History API - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/History_API/Working_with_the_History_API",
      "checked": "2026-12-12",
      "scope": "기록 생성과 현재 항목 갱신"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "A에서 B로 이동한 다음 B의 주소만 C로 교정했습니다. 한 번 뒤로 가면 A가 나오려면 어떤 순서로 기록할까요?",
    "answer": "B를 pushState로 추가하고 현재 항목을 replaceState로 C로 바꿉니다. 기록에는 A와 C가 남습니다."
  }
}
---

검색 화면에서 ‘자료구조’를 입력하는 동안 주소창의 검색어도 바뀝니다. 한 글자마다 기록을 추가하면 결과를 본 뒤 뒤로 가기를 여러 번 눌러야 검색 전 화면으로 돌아갑니다.

입력 중에는 화면 안에서만 후보를 바꾸고 검색을 확정할 때 pushState로 같은 출처의 새 주소를 남깁니다. 검색 전 상태와 확정한 상태가 기록에 나란히 남습니다.

결과 화면에서 잘못된 페이지 번호를 1로 바로잡는 일은 replaceState로 처리할 수 있습니다. 주소를 고쳐도 결과 목록은 저절로 바뀌지 않으므로 애플리케이션이 해당 조건으로 화면을 갱신합니다.
