---
{
  "id": "git-worktree",
  "name": "Git 작업 트리 분리",
  "aliases": [
    "git worktree",
    "연결된 작업 트리",
    "워크트리"
  ],
  "tags": [
    "별도 작업 폴더",
    "HEAD",
    "인덱스",
    "브랜치"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "Git의 worktree 기능은 한 저장소에 여러 작업 폴더를 연결해 서로 다른 커밋의 파일을 동시에 열어 둘 수 있게 합니다.",
  "summary": "검색 화면을 고치던 중 이전 배포판을 확인해야 할 때가 있습니다. 현재 폴더의 편집 내용을 그대로 두고, 다른 폴더에 배포 당시 파일을 펼쳐 두 버전을 비교할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-branch"
    },
    {
      "type": "related",
      "id": "git-commit"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git · git-worktree",
      "url": "https://git-scm.com/docs/git-worktree",
      "checked": "2026-12-12",
      "scope": "연결된 작업 트리가 공유하는 저장소와 분리된 HEAD·인덱스, 분리된 HEAD로 여는 방법과 같은 브랜치 사용 제약"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "main에서 문서를 수정해 다음 커밋에 넣을 준비만 했습니다. 기존 태그 v1을 git worktree add --detach ../old v1으로 열었습니다. 새 폴더에서 방금 준비한 변경과 기존 커밋 이력 중 무엇이 보일까요?",
    "answer": "기존 커밋 이력은 공유하므로 조회할 수 있습니다. 기본 git log는 v1에서 거슬러 올라갑니다. main의 이후 커밋을 보려면 git log main처럼 브랜치를 지정합니다. 새 폴더는 v1의 파일과 별도 인덱스를 사용하므로 main의 작업 트리에서만 준비한 변경은 따라오지 않습니다."
  }
}
---

현재 폴더에는 아직 커밋하지 않은 검색 화면 수정이 있습니다. 배포판을 가리키는 v1 태그가 있고 옆에 새 폴더를 만들 수 있다고 합시다. git worktree add --detach ../inspect v1을 실행하면 해당 시점의 파일을 별도 폴더에서 확인할 수 있습니다.

두 폴더는 커밋 이력과 브랜치 정보를 공유합니다. 반면 현재 어느 지점을 가리키는지 표시하는 HEAD와 다음 커밋에 넣을 내용을 준비하는 인덱스는 작업 트리별로 따로 관리합니다. 편집 중인 파일도 각 폴더에 있습니다.

예시의 --detach는 특정 브랜치에 연결하지 않고 v1의 커밋을 직접 가리키게 합니다. 다른 작업 트리가 이미 사용 중인 브랜치를 다시 열려고 하면 Git은 기본적으로 거부합니다.

현재 폴더에서 저장만 한 변경은 배포판 커밋에 들어 있지 않으므로 새 폴더에 나타나지 않습니다. 두 앱을 동시에 실행할 때 포트나 외부 데이터베이스까지 자동으로 분리되는 것도 아니므로 실행 설정을 따로 확인합니다.
