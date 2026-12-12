---
{
  "id": "git-commit",
  "name": "Git 커밋",
  "aliases": [
    "커밋",
    "git commit",
    "깃 커밋",
    "Git커밋"
  ],
  "tags": [
    "버전 관리",
    "스테이징",
    "스냅샷"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "Git 커밋은 프로젝트 파일의 한 시점 상태와 작성 정보, 변경 설명 등을 묶어 저장소 이력에 남기는 기록입니다.",
  "summary": "파일을 고친 뒤 다음 커밋에 담을 내용을 고릅니다. 그 뒤에 같은 파일을 한 번 더 고쳤다면 커밋에 담길 내용과 편집기에서 보는 내용이 다를 수 있습니다.",
  "relations": [
    {
      "type": "related",
      "id": "software-configuration-management"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Pro Git 2판 · 2.2 Recording Changes to the Repository",
      "url": "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository",
      "checked": "2026-12-12",
      "scope": "git add 시점의 내용과 이후 수정의 구분, 준비한 내용만 커밋하는 기본 동작"
    },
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
    "question": "파일의 제목을 ‘복습’에서 ‘오늘 복습’으로 고치고 git add로 담았습니다. 다시 ‘오늘의 복습’으로 저장한 뒤 기본 git commit을 실행하면 커밋과 작업 파일에는 각각 어떤 제목이 남을까요?",
    "answer": "커밋에는 마지막으로 담은 ‘오늘 복습’이, 작업 파일에는 ‘오늘의 복습’이 남습니다. 마지막 수정까지 담으려면 커밋 전에 git add를 다시 실행합니다."
  }
}
---

복습 안내문 한 편을 고칩니다. 원래 제목은 ‘복습’입니다. ‘오늘 복습’으로 바꿔 저장하면 내 컴퓨터의 작업 파일이 달라집니다.

Git에는 다음 커밋에 담을 파일 상태를 준비하는 곳이 있습니다. 이를 스테이징 영역이라고 합니다. 안내문에 git add를 실행하면 지금의 ‘오늘 복습’이 여기에 담깁니다.

제목을 ‘오늘의 복습’으로 다시 고쳐 저장합니다. 준비한 내용을 바꾸지 않고 기본 git commit을 실행하면 새 커밋에 담긴 안내문의 제목은 ‘오늘 복습’입니다. 두 번째 수정은 작업 파일에 남습니다. 함께 기록하려면 커밋 전에 안내문을 다시 담아야 합니다.

커밋이 가리키는 프로젝트 전체의 파일 상태를 스냅샷이라고 합니다. 이번에 손대지 않은 기존 파일도 그 상태에 포함됩니다. 보통의 새 커밋은 바로 앞 커밋을 부모로 가리키므로, 둘을 비교해 무엇이 달라졌는지 볼 수 있습니다.
