---
{
  "id": "git-revert",
  "name": "이력을 보존하는 변경 취소",
  "aliases": [
    "git revert"
  ],
  "tags": [
    "Git"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "git revert는 특정 커밋이 만든 효과를 반대로 적용하는 새 변경을 기록합니다.",
  "summary": "이미 공유된 이력을 남기면서 잘못된 수정의 영향을 상쇄할 수 있습니다. 그사이에 바뀐 코드와 어떻게 조합되는지 살펴야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-commit"
    },
    {
      "type": "compare",
      "id": "git-cherry-pick"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git - git-revert Documentation",
      "url": "https://git-scm.com/docs/git-revert",
      "checked": "2026-12-12",
      "scope": "효과를 되돌리는 새 커밋"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "이전 커밋의 변경을 취소했는데도 git log에 그 커밋이 보입니다. 실패했을까요?",
    "answer": "원래 커밋이 이력에 남는 것이 정상입니다. 새 커밋의 차이와 실제 실행 결과로 취소 효과를 확인합니다."
  }
}
---

월요일에 배송비를 3천 원에서 4천 원으로 바꿨습니다. 화요일에는 별도 파일에서 결제 화면의 문구를 다듬었습니다. 수요일에 가격 조정만 취소하기로 했습니다.

월요일 변경을 되돌리는 새 커밋을 만들면 배송비는 3천 원으로 돌아가고 화요일의 문구는 유지될 수 있습니다. 기록에는 가격이 올랐던 사실과 다시 내린 이유가 각각 남습니다.

화요일에 같은 배송비 줄도 고쳤다면 어떤 값을 남겨야 할지 충돌이 생길 수 있습니다. 또한 이미 발행한 영수증과 고객에게 보낸 안내는 코드가 바뀌었다고 자동으로 정정되지 않습니다.
