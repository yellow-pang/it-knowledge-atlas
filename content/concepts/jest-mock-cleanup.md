---
{
  "id": "jest-mock-cleanup",
  "name": "모의 함수 기록과 구현 초기화",
  "aliases": [
    "mockClear",
    "mockReset"
  ],
  "tags": [
    "테스트 격리"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "Jest의 모의 함수 정리는 호출 기록을 비우는 일, 대체 구현을 없애는 일, 원래 메서드를 복원하는 일로 구분됩니다.",
  "summary": "다음 테스트에도 같은 대체 동작이 필요한지, 실제 구현으로 돌아가야 하는지에 따라 정리 방법을 고릅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "jest-spy"
    },
    {
      "type": "related",
      "id": "jest-hooks"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Mock Functions · Jest",
      "url": "https://jestjs.io/docs/mock-function-api",
      "checked": "2026-12-12",
      "scope": "초기화 방식별 효과"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "스파이의 호출 횟수는 0으로 돌아왔는데 실제 시각 대신 고정값이 계속 나옵니다. 무엇을 확인할까요?",
    "answer": "기록만 비우는 mockClear를 썼는지 봅니다. 원래 시계 메서드로 돌아가려면 스파이를 복원합니다."
  },
  "comparisonTable": {
    "caption": "스파이의 정리 결과",
    "columns": [
      "메서드",
      "호출 기록",
      "이후 동작"
    ],
    "rows": [
      [
        "mockClear",
        "비움",
        "대체 구현 유지"
      ],
      [
        "mockReset",
        "비움",
        "빈 함수"
      ],
      [
        "mockRestore",
        "비움",
        "원본 복원"
      ]
    ]
  }
}
---

시계 메서드에 스파이를 붙이고 언제나 9시를 돌려주게 했습니다. 첫 테스트에서 두 번 불렀습니다. 다음 테스트도 9시에서 출발하되 횟수는 새로 세고 싶습니다.

mockClear는 호출 기록을 비우고 설정한 동작을 남깁니다. mockReset은 기록을 지우고 대체 구현도 빈 함수로 바꿉니다. 시계를 다시 읽어도 9시가 나오지 않고 기본적으로 undefined를 받습니다.

원래 시계 메서드가 필요하면 spyOn으로 만든 스파이에 mockRestore를 적용합니다. 직접 만든 jest.fn을 속성에 대입했다면 복원할 원본을 자신이 따로 보관해야 합니다.
