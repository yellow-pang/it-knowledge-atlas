---
{
  "id": "git-cherry-pick",
  "name": "특정 커밋의 변경 가져오기",
  "aliases": [
    "git cherry-pick"
  ],
  "tags": [
    "Git"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "체리픽은 선택한 커밋이 도입한 변경을 현재 작업 지점에 적용하는 방법입니다.",
  "summary": "기본적으로 적용한 결과를 새 커밋으로 남깁니다. 원래 변경이 의존하던 앞선 작업까지 자동으로 골라 오지는 않습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-commit"
    },
    {
      "type": "related",
      "id": "git-rebase"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git - git-cherry-pick Documentation",
      "url": "https://git-scm.com/docs/git-cherry-pick",
      "checked": "2026-12-12",
      "scope": "선택한 변경의 재적용"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "패치가 새 설정 키를 읽는데 그 키는 앞선 커밋에서 추가됐습니다. 패치 하나만 가져왔을 때 어떤 위험이 있나요?",
    "answer": "설정 정의가 없어 기본값으로 잘못 동작하거나 실행이 실패할 수 있습니다. 선행 변경의 필요성과 대상 버전의 동작을 확인합니다."
  }
}
---

개발 브랜치에 새 검색 기능과 날짜 표시 오류 수정이 차례로 들어갔습니다. 출시한 버전에는 오류 수정만 필요합니다. 개발 브랜치 전체를 병합하면 아직 검토 중인 검색 기능까지 들어갑니다.

날짜 수정 커밋과 그 부모 사이의 차이를 먼저 살핍니다. 독립된 변경이라면 출시 브랜치에서 그 커밋을 골라 적용할 수 있습니다. 출시 쪽의 부모가 다르므로 새 커밋은 보통 다른 번호를 갖습니다.

수정이 앞서 추가한 날짜 함수에 의존한다면 글자 충돌 없이 적용돼도 실행 중 실패할 수 있습니다. 가져온 줄만 비교하지 말고 출시 버전의 입력으로 재현하던 오류가 해결됐는지 검사합니다.
