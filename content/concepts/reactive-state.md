---
{
  "id": "reactive-state",
  "name": "화면의 반응형 상태",
  "aliases": [
    "Reactive State",
    "Svelte $state",
    "반응형 변수"
  ],
  "tags": [
    "Star 실습",
    "스타 실습",
    "sveltejs/svelte",
    "Svelte"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "반응형 상태는 값이 바뀌면 그 값을 사용하는 화면이나 계산에 변경 사실을 알릴 수 있는 데이터입니다.",
  "summary": "입력할 때마다 합계나 남은 수량을 화면에 반영하려면 어떤 값이 바뀌고 누가 그 값을 읽는지 알아야 합니다. Svelte 5에서는 $state로 이런 값을 선언할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "ordered-list"
    },
    {
      "type": "related",
      "id": "user-story"
    },
    {
      "type": "related",
      "id": "variable-assignment"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Svelte 5 · $state",
      "url": "https://svelte.dev/docs/svelte/$state",
      "checked": "2026-12-12",
      "scope": "Svelte 5의 $state 선언, 배열과 일반 객체의 깊은 반응성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 공식 문서와 공개 구현을 참고해 설명과 연습 문제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 줄짜리 주문의 두 번째 항목 수량을 1에서 4로 수정합니다. 화면에서 rows[1].qty와 rows.length를 읽고 있다면 각각 무엇이 보일까요?",
    "answer": "두 번째 항목의 수량은 4가 됩니다. 기존 항목의 속성만 바꿨으므로 줄 수는 2입니다."
  }
}
---

장바구니 첫 줄에 연필 두 자루를 담았습니다. 화면에는 첫 상품의 수량과 서로 다른 상품 줄 수가 보입니다. 연필을 한 자루 더 담아도 상품 줄 수는 그대로여야 합니다.

Svelte 5에서 let rows = $state([{qty: 2}])로 목록을 만듭니다. 여기서 rows는 배열이고 첫 항목의 qty가 연필 수량입니다. 화면에서 rows[0].qty와 rows.length를 각각 읽어 표시합니다.

더하기 버튼이 rows[0].qty를 3으로 바꾸면 수량 표시는 3이 됩니다. 배열에 새 항목을 넣지 않았으므로 줄 수는 여전히 1입니다. 이번에는 지우개 한 줄을 추가하면 줄 수도 2로 바뀝니다.

이처럼 배열 안의 일반 객체에서 일어난 변화까지 추적합니다. 다른 도구로 옮길 때도 먼저 바뀌는 원본과 화면이 읽는 값을 나눠서 생각하면 됩니다.
