---
{
  "id": "git-status",
  "name": "작업 트리의 변경 상태",
  "aliases": [
    "git status"
  ],
  "tags": [
    "Git"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "git status는 현재 커밋, 다음 커밋을 준비하는 인덱스, 작업 중인 파일 사이의 변경 상태를 보여 줍니다.",
  "summary": "짧은 출력에서 일반적인 추적 파일은 앞 글자가 인덱스 쪽의 변경, 뒤 글자가 그 뒤 작업 트리의 변경을 가리킵니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-commit"
    },
    {
      "type": "related",
      "id": "git-stage"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Git - git-status Documentation",
      "url": "https://git-scm.com/docs/git-status",
      "checked": "2026-12-12",
      "scope": "인덱스와 작업 트리의 상태 열"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "추적하던 파일 앞의 첫 칸은 비고 둘째에 M만 보입니다. 다른 옵션 없이 커밋하면 이 수정이 들어갈까요?",
    "answer": "작업 트리의 수정만 있고 인덱스에는 반영되지 않았습니다. 이 상태에서 일반 커밋에는 해당 수정이 들어가지 않습니다."
  }
}
---

소개 문서의 제목을 고쳐 등록하고 본문에 예시를 하나 더 썼습니다. git status --short에서 문서 앞에 MM이 찍힙니다. 한 파일에서 서로 다른 두 비교의 결과가 보인 것입니다.

첫 M은 현재 커밋과 인덱스 사이에 차이가 있다는 뜻입니다. 두 번째 M은 인덱스와 디스크의 파일 사이에도 차이가 있다는 뜻입니다. 지금 그대로 일반 커밋을 만들면 예시는 빠집니다.

새로 쓴 문서가 ??로 표시된다면 아직 추적되지 않습니다. 충돌 중인 파일에는 별도의 상태 조합도 쓰이므로 평소의 두 글자 해석을 모든 경우에 적용하지 않습니다.
