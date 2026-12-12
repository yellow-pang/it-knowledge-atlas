---
{
  "id": "git-tag",
  "name": "배포 지점의 태그",
  "aliases": [
    "git tag"
  ],
  "tags": [
    "Git"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "태그는 특정 객체에 사람이 읽을 수 있는 이름을 붙여 배포 지점 등을 다시 찾게 하는 참조입니다.",
  "summary": "일반적인 브랜치는 작업하며 앞쪽으로 이동합니다. 배포 이름은 같은 시점을 계속 가리키도록 관리해야 나중에 결과를 대조할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-branch"
    },
    {
      "type": "related",
      "id": "git-show"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git - git-tag Documentation",
      "url": "https://git-scm.com/docs/git-tag",
      "checked": "2026-12-12",
      "scope": "주석 태그와 경량 태그"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "태그를 만든 날과 커밋을 만든 날을 따로 확인하려 합니다. 어떤 형태가 적합할까요?",
    "answer": "주석 태그에는 태그 자체의 작성 시각이 있습니다. 대상 커밋의 작성 기록과 나누어 확인할 수 있습니다."
  },
  "comparisonTable": {
    "caption": "배포 표시 방식",
    "columns": [
      "종류",
      "직접 가리키는 대상",
      "태그 자체 설명"
    ],
    "rows": [
      [
        "경량",
        "지정한 객체",
        "없음"
      ],
      [
        "주석",
        "태그 객체",
        "기록 가능"
      ]
    ]
  }
}
---

월요일에 main의 커밋 A로 앱을 배포하고 v1.4.0이라는 태그를 만들었습니다. 금요일에 main은 C까지 전진했지만 기존 배포판을 조사하려면 여전히 A를 찾아야 합니다.

경량 태그는 대상 객체를 직접 가리킵니다. 주석 태그는 태그를 만든 사람과 시각, 설명 등을 담는 별도의 태그 객체를 둡니다. 배포 이유를 함께 남기려면 이 차이가 유용합니다.

버그를 고친 뒤 같은 이름을 다른 커밋으로 옮기면 먼저 받은 동료와 나중에 받은 동료가 같은 이름으로 다른 코드를 볼 수 있습니다. 수정 배포에는 구별되는 이름을 사용합니다.
