---
{
  "id": "derived-state",
  "name": "원본에서 계산하는 파생 상태",
  "aliases": [
    "Derived State",
    "Svelte $derived",
    "파생 값"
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
  "definition": "파생 상태는 기존 값들에 정해진 계산을 적용해 얻는 값으로, 원본이 바뀌면 그에 맞춰 다시 구할 수 있습니다.",
  "summary": "수량과 단가로 합계를 구할 수 있다면 세 값을 따로 수정할 필요가 없습니다. 합계가 언제 다시 계산되는지 보려면 계산식에서 어떤 상태를 읽는지 찾습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "reactive-state"
    },
    {
      "type": "related",
      "id": "sql-view"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Svelte 5 · $derived",
      "url": "https://svelte.dev/docs/svelte/$derived",
      "checked": "2026-12-12",
      "scope": "Svelte 5의 의존성 추적과 재계산 시점, 부수 효과가 없는 계산식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 공식 문서와 공개 구현을 참고해 설명과 연습 문제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "배송비가 기본료 300원과 상자당 50원의 합입니다. 상자가 4개에서 6개로 바뀌면 배송비는 얼마에서 얼마로 변하나요? 배송지 별명만 바꾼 경우도 설명하세요.",
    "answer": "500원에서 600원으로 바뀝니다. 이 식은 기본료, 상자당 요금, 상자 수만 읽습니다. 별명은 계산에 쓰지 않으므로 배송비는 그대로입니다."
  }
}
---

인쇄 한 장에 80원이고 두 장을 골랐습니다. 화면에는 160원이 보입니다. 수량을 세 장으로 고친 뒤에도 합계가 160원이라면 수량과 합계를 따로 저장하고 한쪽만 갱신했는지 살펴봅니다.

Svelte 5에서 매수인 count와 단가인 price를 각각 $state로 선언합니다. 합계는 let total = $derived(count * price)로 둡니다. 식을 계산하면서 읽은 두 값이 합계의 의존 대상입니다.

count가 3이 되면 기존 합계가 더는 최신이 아님을 표시합니다. 화면이 합계를 다시 읽을 때 3과 80을 곱해 240원을 얻습니다. 계산과 무관한 도움말의 열림 상태를 바꿔도 합계의 근거는 그대로입니다.

합계를 구하는 식에는 계산만 둡니다. 합계를 표시할 때마다 결제 요청까지 보내면 화면이 값을 읽는 시점에 외부 작업도 실행되는 문제가 생깁니다.
