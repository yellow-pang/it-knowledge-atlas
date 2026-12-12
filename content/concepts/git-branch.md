---
{
  "id": "git-branch",
  "name": "Git 브랜치",
  "aliases": [
    "브랜치",
    "git branch",
    "깃 브랜치",
    "Git브랜치"
  ],
  "tags": [
    "HEAD",
    "분기",
    "버전 관리"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "Git 브랜치는 한 작업의 이력에서 끝에 있는 커밋을 가리키며 작업에 따라 이동하는 이름입니다.",
  "summary": "두 브랜치가 같은 커밋에서 출발해도 한쪽에서 새 커밋을 만들면 그 브랜치만 새 커밋으로 이동합니다. 덕분에 기존 버전을 유지하면서 새 기능을 시험할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-commit"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Pro Git 2판 · 3.1 Branches in a Nutshell",
      "url": "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell",
      "checked": "2026-12-12",
      "scope": "커밋 객체의 스냅샷·부모 참조, 브랜치 생성과 HEAD, 커밋에 따른 이동"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "main이 커밋 A를 가리킬 때 새 브랜치 quiz를 만들었습니다. quiz로 전환해 B를 커밋하고 main으로 돌아와 C를 커밋했습니다. 두 브랜치의 위치와 B, C의 부모는 각각 무엇일까요?",
    "answer": "quiz는 B, main은 C를 가리킵니다. 두 작업 모두 A에서 시작했으므로 B와 C의 부모는 각각 A입니다."
  },
  "comparisonTable": {
    "caption": "작업에 따른 브랜치 위치",
    "columns": [
      "시점",
      "main",
      "quiz"
    ],
    "rows": [
      [
        "quiz 생성 직후",
        "A",
        "A"
      ],
      [
        "quiz에서 B 기록",
        "A",
        "B"
      ],
      [
        "main에서 C 기록",
        "C",
        "B"
      ]
    ]
  }
}
---

안정적으로 작동하는 학습 앱을 그대로 두고 퀴즈를 실험하려고 합니다. 기본 브랜치인 main은 커밋 A를 가리킵니다.

git branch quiz를 실행하면 quiz도 A를 가리킵니다. 브랜치를 만들기만 하면 작업 중인 브랜치는 여전히 main입니다. 이처럼 브랜치에서 작업할 때 Git은 HEAD라는 표시로 현재 브랜치를 가리킵니다.

quiz로 전환하고 퀴즈를 추가해 B를 커밋합니다. HEAD가 가리키는 quiz만 B로 옮겨 가고 main은 A에 남습니다. 파일 수정까지 모두 커밋한 상태에서 main으로 돌아가면 작업 파일은 다시 A의 모습입니다.

여기서 안내문 오타를 고쳐 C를 커밋하면 main이 C로 이동합니다. C가 나중에 생겼어도 B의 퀴즈는 포함하지 않습니다. 두 변경을 함께 쓰려면 이제 두 갈래의 작업을 합쳐야 합니다.
