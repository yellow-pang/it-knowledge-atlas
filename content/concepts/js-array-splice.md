---
{
  "id": "js-array-splice",
  "name": "배열의 구간 교체와 삭제 결과",
  "aliases": [
    "Array.prototype.splice",
    "자바스크립트 배열 교체"
  ],
  "tags": [
    "JavaScript",
    "배열 편집"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바스크립트 배열의 splice는 지정한 위치에서 일부 항목을 지우거나 끼워 넣고 지워진 항목을 배열로 반환합니다.",
  "summary": "편집을 마친 배열과 작업을 취소할 때 돌려놓을 항목을 서로 다른 곳에서 찾습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "ordered-list"
    },
    {
      "id": "js-array-slice",
      "type": "compare"
    },
    {
      "id": "js-const",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "MDN JavaScript · Array.splice",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice",
      "checked": "2026-12-12",
      "scope": "시작 위치와 삭제 개수 및 삽입 항목에 따른 배열 변경과 반환값"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "[1, 2, 3]에 splice(2, 1)을 적용한 뒤 반환값과 원래 배열은 각각 무엇인가요?",
    "answer": "마지막 숫자 하나를 담은 [3]이 반환되고 원래 배열에는 [1, 2]가 남습니다."
  },
  "comparisonTable": {
    "caption": "두 메서드의 두 번째 인수",
    "columns": [
      "호출",
      "두 번째 인수",
      "원본 순서"
    ],
    "rows": [
      [
        "slice(2, 3)",
        "제외할 끝 위치",
        "유지"
      ],
      [
        "splice(2, 3)",
        "지울 개수",
        "항목을 지우면 변경"
      ]
    ]
  }
}
---

재생 목록 songs에 ["봄", "여름", "가을", "겨울"]이 있습니다. 가운데 두 곡을 합창곡 한 곡으로 바꾸기 위해 removed = songs.splice(1, 2, "합창")을 실행합니다.

시작 위치 1은 여름을 가리킵니다. 두 번째 인수 2는 삭제할 개수입니다. 여름과 가을을 뺀 자리에 합창이 들어가 songs에는 ["봄", "합창", "겨울"]이 남습니다. removed에서 읽을 수 있는 값은 ["여름", "가을"]입니다.

두 번째 인수를 0으로 지정해도 새 곡은 넣을 수 있습니다. 이때 돌아오는 빈 배열은 지운 곡이 없다는 뜻입니다. 반환값만 비어 있다고 해서 원본에 아무 변화가 없었다고 판단할 수 없습니다.
