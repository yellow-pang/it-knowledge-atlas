---
{
  "id": "git-fast-forward",
  "name": "빨리 감기 병합",
  "aliases": [
    "Fast-forward"
  ],
  "tags": [
    "Git"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "빨리 감기는 현재 브랜치 끝이 상대의 조상일 때 새 병합 커밋 없이 참조를 상대 끝까지 전진시키는 방식입니다.",
  "summary": "현재 이력이 이미 상대 이력 안에 들어 있어야 합니다. 파일이 서로 충돌하는지와는 다른 조건입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-merge-base"
    },
    {
      "type": "compare",
      "id": "git-rebase"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git - git-merge Documentation",
      "url": "https://git-scm.com/docs/git-merge",
      "checked": "2026-12-12",
      "scope": "빨리 감기의 조건과 병합 커밋"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "두 브랜치의 파일 내용이 완전히 같으면 빨리 감기가 항상 가능할까요?",
    "answer": "커밋의 조상 관계에 달려 있습니다. 독립된 커밋으로 같은 내용을 만들었다면 양쪽 끝이 갈라져 있을 수 있습니다."
  }
}
---

main은 A를 가리키고 기능 브랜치는 A에서 B와 C를 쌓았습니다. main을 C로 옮기면 A도 그대로 C의 이력에 남습니다. 따로 두 결과를 합치는 커밋이 필요하지 않습니다.

그 사이 main에만 D가 생겼다고 바꿔 봅니다. C를 따라가도 D에 닿지 않습니다. 두 브랜치가 전혀 다른 파일을 수정했어도 참조를 앞으로 옮기는 방식만으로는 양쪽 이력을 모두 보존할 수 없습니다.

git merge --ff-only는 이런 상황에서 통합을 중지합니다. 충돌이 났다는 뜻으로 곧장 파일을 고치기 전에 양쪽의 조상 관계와 선택한 병합 정책을 확인합니다.
