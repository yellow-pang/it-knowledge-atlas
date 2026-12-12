---
{
  "id": "keyed-list",
  "name": "목록 렌더링과 항목 키",
  "aliases": [
    "Keyed Each",
    "목록 키",
    "Keyed List"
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
  "definition": "목록 키는 화면을 다시 그릴 때 같은 항목을 구별해 이전에 만든 화면 요소와 연결하는 값입니다.",
  "summary": "목록의 맨 앞을 지우면 남은 항목의 위치 번호가 바뀝니다. 입력 중인 메모처럼 각 행에 남은 상태가 어느 항목을 따라가야 하는지 생각해 보면 키를 고르기 쉽습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "reactive-state"
    },
    {
      "type": "related",
      "id": "primary-key"
    },
    {
      "type": "related",
      "id": "ordered-list"
    },
    {
      "type": "related",
      "id": "list-aliasing-copy"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Svelte 5 · {#each ...}",
      "url": "https://svelte.dev/docs/svelte/each",
      "checked": "2026-12-12",
      "scope": "Svelte의 키가 있는 each 블록과 고유 키의 역할"
    },
    {
      "title": "Svelte · Keyed each blocks",
      "url": "https://svelte.dev/tutorial/svelte/keyed-each-blocks",
      "checked": "2026-12-12",
      "scope": "첫 항목 삭제 시 키 지정 여부에 따른 컴포넌트 재사용 차이"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 공식 문서와 공개 구현을 참고해 설명과 연습 문제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 학생이 두 과목을 신청했습니다. 수강 신청 행을 날짜순으로 재정렬해도 입력 중인 값이 올바른 행에 남으려면 배열 위치, 학생 번호, 고유 신청 번호 중 무엇을 키로 쓸까요?",
    "answer": "고유 신청 번호를 씁니다. 배열 위치는 정렬하면 달라질 수 있고 학생 번호는 두 행에서 같습니다. 신청 번호는 두 신청을 구별하고 순서가 바뀌어도 유지됩니다."
  },
  "comparisonTable": {
    "caption": "A를 지우고 B만 남길 때의 행 상태",
    "columns": [
      "기준",
      "남는 구성 요소",
      "초기화하지 않은 메모"
    ],
    "rows": [
      [
        "위치",
        "첫 번째 행",
        "오전"
      ],
      [
        "신청 ID",
        "B의 행",
        "오후"
      ]
    ]
  }
}
---

목록에 신청 A와 B가 차례로 있습니다. 각 행의 화면 구성 요소는 입력 중인 메모를 자기 안에 보관합니다. 첫 행에 ‘오전’, 두 번째 행에 ‘오후’를 적었고 아직 서버에는 저장하지 않았습니다.

이제 신청 A를 지웁니다. 위치를 기준으로 행을 재사용하면 첫 번째 행은 남아 있고 표시하는 신청만 B로 바뀔 수 있습니다. 행 안의 메모를 초기화하지 않았다면 B 옆에 ‘오전’이 보일 수 있습니다.

Svelte 5에서는 {#each rows as row (row.id)}처럼 항목마다 고유하고 유지되는 신청 ID를 키로 지정할 수 있습니다. A의 행이 사라지고 B의 행이 앞으로 오면서 ‘오후’도 B와 함께 남습니다.

신청자가 같을 수 있으므로 신청자 이름은 이 목록의 키로 부적절합니다. 위치가 달라져도 같은 신청을 알아볼 수 있는 값을 고릅니다.
