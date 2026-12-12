---
{
  "id": "git-merge-base",
  "name": "브랜치의 공통 조상",
  "aliases": [
    "git merge-base"
  ],
  "tags": [
    "Git"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "병합 기준은 두 커밋의 공통 조상 중 다른 공통 조상의 조상으로 밀려나지 않는 지점입니다.",
  "summary": "간단히 갈라진 이력에서는 양쪽이 공유하는 가장 가까운 출발점입니다. 세 방향 병합은 이 기준에서 각각 무엇을 바꿨는지 살핍니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-branch"
    },
    {
      "type": "related",
      "id": "git-fetch"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git - git-merge-base Documentation",
      "url": "https://git-scm.com/docs/git-merge-base",
      "checked": "2026-12-12",
      "scope": "최적 공통 조상과 조상 검사"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "A에서 B, C가 차례로 이어질 때 B와 C의 병합 기준은 어디인가요?",
    "answer": "B가 이미 C의 조상입니다. 두 지점이 공유하는 가장 가까운 커밋은 B 자신입니다."
  }
}
---

기본 줄기가 A에서 B로 이어진 뒤 한쪽은 C, 다른 쪽은 D와 E로 이어졌습니다. C와 E에서 부모를 따라가면 A와 B를 공통으로 만납니다. B도 A에서 나왔으므로 더 가까운 B가 기준입니다.

B의 제목이 ‘주문’이고 C만 ‘주문 내역’으로 고쳤다고 합시다. E 쪽은 원래 제목을 유지하고 본문만 고쳤습니다. 두 최종 파일만 비교할 때와 달리 기준을 보면 어느 쪽이 제목을 바꿨는지 알 수 있습니다.

git merge-base C E로 기준을 구할 수 있습니다. 여러 차례 교차 병합된 이력에는 후보가 여러 개일 수도 있어 모든 이력을 한 갈래로 단순화할 수는 없습니다.
