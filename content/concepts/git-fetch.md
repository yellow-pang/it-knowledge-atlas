---
{
  "id": "git-fetch",
  "name": "원격 추적 브랜치 갱신",
  "aliases": [
    "git fetch"
  ],
  "tags": [
    "Git"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "git fetch는 다른 저장소에서 필요한 객체와 참조 정보를 받아 로컬의 원격 추적 브랜치 등을 갱신합니다.",
  "summary": "일반적인 설정에서 origin/main은 마지막으로 관찰한 원격 main의 위치입니다. 내 작업 브랜치에 그 내용을 합치는 단계는 따로 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-branch"
    },
    {
      "type": "related",
      "id": "git-merge-base"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git - git-fetch Documentation",
      "url": "https://git-scm.com/docs/git-fetch",
      "checked": "2026-12-12",
      "scope": "원격 객체 가져오기와 참조 갱신"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "어제 받은 origin/main과 내 브랜치가 같습니다. 오늘 서버에도 새 변경이 없다고 단정할 수 있을까요?",
    "answer": "원격 추적 브랜치는 지난번에 관찰한 상태입니다. 최신 원격 정보를 다시 받아야 그 시점의 변경을 비교할 수 있습니다."
  }
}
---

오전에 저장소를 복제했을 때 main과 origin/main은 A를 가리켰습니다. 오후에 동료가 B를 게시해도 내 컴퓨터의 origin/main이 실시간으로 움직이지는 않습니다.

일반적인 복제 설정에서 git fetch origin을 실행하면 B를 받아 origin/main을 갱신합니다. 내 main은 여전히 A이고 편집 중인 파일도 그대로일 수 있습니다.

git log main..origin/main으로 상대편에만 있는 커밋을 확인합니다. 내가 추가한 커밋도 있다면 반대 방향의 차이까지 봅니다. 양쪽 이력이 어디까지 같은지 확인해야 어떤 방식으로 통합할지 결정할 수 있습니다.
