---
{
  "id": "git-bisect",
  "name": "Git 이분 탐색",
  "aliases": [
    "git bisect",
    "회귀 커밋 탐색",
    "깃 비섹트"
  ],
  "tags": [
    "정상과 실패",
    "변경 이력",
    "재현 조건",
    "커밋 범위"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "git bisect는 정상 동작하던 커밋과 문제가 나타난 커밋 사이를 나누어 검사하면서 동작이 바뀐 커밋을 좁히는 Git 명령입니다.",
  "summary": "지난 배포판에서는 저장이 됐는데 지금은 실패한다면 두 버전 사이를 전부 실행할 필요가 없을 수 있습니다. 같은 조건으로 중간 커밋을 확인하고 결과에 따라 탐색 범위를 줄입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-commit"
    },
    {
      "type": "related",
      "id": "binary-search"
    },
    {
      "type": "related",
      "id": "regression-testing"
    },
    {
      "type": "related",
      "id": "git-worktree"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git · git-bisect",
      "url": "https://git-scm.com/docs/git-bisect",
      "checked": "2026-12-12",
      "scope": "정상·실패 지점 지정과 중간 커밋 판정, 검사 불가능한 커밋 건너뛰기의 한계, 탐색 종료"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "A부터 G까지 일렬로 이어진 커밋 중 한 번만 정상에서 실패로 바뀝니다. A와 D는 정상, F와 G는 실패인데 E는 빌드할 수 없습니다. 최초 실패 후보와 E를 곧바로 실패로 표시하면 안 되는 이유는 무엇인가요?",
    "answer": "E 또는 F입니다. E에서는 조사 중인 기능의 실패 여부를 확인하지 못했습니다. 빌드 실패를 해당 기능의 실패로 표시하면 F를 잘못 제외할 수 있어 검사를 건너뛰거나 빌드 환경부터 마련합니다."
  }
}
---

커밋 A부터 G까지 차례로 이어진 이력이 있습니다. A에서는 한글 제목을 저장할 수 있고 G에서는 실패합니다. 한 번 실패하기 시작한 뒤 계속 실패했다고 가정하고, G를 연 깨끗한 시험용 작업 트리에서 출발합니다.

git bisect start로 탐색을 시작하고 git bisect bad로 현재 상태를 실패로 표시합니다. 정상인 A에 v1 태그가 있다면 git bisect good v1으로 반대쪽 경계를 지정합니다. Git이 중간 커밋의 파일을 꺼내 줍니다.

D를 검사했는데 성공하면 git bisect good을 입력합니다. 최초 실패 후보는 E부터 G까지입니다. 다음 검사에서 같은 문제가 재현되면 git bisect bad로 표시합니다. 탐색을 마치면 git bisect reset으로 시작했던 지점으로 돌아갑니다.

과거 버전의 빌드가 안 돼 저장 기능을 시험할 수 없다면 git bisect skip으로 건너뛸 수 있습니다. 건너뛴 커밋이 변화 지점에 인접하면 최초 실패를 하나로 좁히지 못할 수 있습니다. 같은 버전에서 성공과 실패가 번갈아 나타나면 재현 조건부터 점검합니다.
