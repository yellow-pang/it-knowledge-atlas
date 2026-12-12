---
{
  "id": "git-stage",
  "name": "스테이징 영역과 부분 선택",
  "aliases": [
    "git add"
  ],
  "tags": [
    "Git"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "스테이징은 작업 중인 내용에서 다음 커밋에 담을 상태를 골라 인덱스에 기록하는 일입니다.",
  "summary": "git add는 실행한 시점의 내용을 담습니다. 같은 파일 안에 성격이 다른 수정이 있으면 변경 조각별로 선택할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-status"
    },
    {
      "type": "related",
      "id": "git-diff"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git - git-add Documentation",
      "url": "https://git-scm.com/docs/git-add",
      "checked": "2026-12-12",
      "scope": "등록 시점의 내용과 부분 추가"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "함수 호출만 등록하고 그 함수의 정의가 담긴 새 파일은 빼먹었습니다. 내 환경에서는 왜 실행될 수 있을까요?",
    "answer": "작업 트리에는 새 파일이 존재합니다. 커밋을 받은 환경에는 정의가 없으므로 등록된 파일 목록과 변경 내용을 함께 확인해야 합니다."
  }
}
---

상품 계산 코드에서 반올림 오류를 고치면서 아래쪽 안내 문구도 손봤습니다. 오류 수정만 먼저 배포하려면 두 변경을 구별할 수 있는 커밋을 만드는 편이 좋습니다.

git add -p로 제시되는 차이를 읽습니다. 계산과 안내 문구가 별도 조각이라면 계산 부분만 선택합니다. 서로 가까운 줄이 한 조각으로 묶였다면 나눌 수 있는지 확인합니다.

그 뒤 편집기에서 계산식을 다시 고쳐도 먼저 등록한 내용은 그대로입니다. 등록한 차이를 다시 읽고 필요한 부분을 갱신합니다. 작업 중인 전체 파일의 테스트만 통과하면 선택한 일부 변경도 통과한다고 보장할 수 없습니다.
