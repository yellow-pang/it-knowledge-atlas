---
{
  "id": "git-rebase",
  "name": "커밋의 기준점 변경",
  "aliases": [
    "git rebase"
  ],
  "tags": [
    "Git"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "리베이스는 한 브랜치에 쌓은 변경들을 새 기준점 위에 순서대로 다시 적용해 이력을 구성하는 작업입니다.",
  "summary": "다시 만든 커밋은 부모가 달라져 식별자도 달라질 수 있습니다. 이미 다른 사람이 사용 중인 이력을 바꾸면 이후 통합에 영향을 줍니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-merge-base"
    },
    {
      "type": "related",
      "id": "merge-conflict"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git - git-rebase Documentation",
      "url": "https://git-scm.com/docs/git-rebase",
      "checked": "2026-12-12",
      "scope": "다른 기반 위에 커밋을 적용하는 과정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "기능 브랜치를 새 기반 위에 옮긴 다음 이전 커밋 번호로 검토한 결과를 그대로 신뢰해도 될까요?",
    "answer": "새 기반의 코드와 결합한 결과가 달라질 수 있습니다. 다시 만들어진 커밋과 최종 차이를 확인하고 관련 테스트를 실행합니다."
  }
}
---

기준 A에서 작업 브랜치에 B와 C를 만들었습니다. 그동안 기본 브랜치는 A에서 D로 전진했습니다. 내 두 수정을 D에서 시작한 것처럼 검토하고 싶습니다.

단순한 경우 B의 변경을 D 위에 적용해 B′를 만들고 그 위에 C의 변경을 적용해 C′를 만듭니다. 결과는 A, D, B′, C′ 순서입니다. B와 B′에서 같은 문장을 고쳤어도 부모가 다릅니다.

D가 바꾼 줄을 B도 건드렸다면 그 단계에서 충돌을 풀어야 할 수 있습니다. 동료가 기존 B를 기준으로 작업하고 있다면 새 이력과의 관계를 먼저 조율해야 중복 적용을 피할 수 있습니다.
