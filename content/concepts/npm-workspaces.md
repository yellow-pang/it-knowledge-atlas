---
{
  "id": "npm-workspaces",
  "name": "다중 패키지 작업 공간",
  "aliases": [
    "npm workspaces"
  ],
  "tags": [
    "npm"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "npm workspaces는 하나의 루트 프로젝트 아래 여러 로컬 패키지를 함께 설치하고 선택해 실행할 수 있게 하는 기능입니다.",
  "summary": "디렉터리와 패키지 이름을 구분합니다. 내부 패키지를 연결해도 실행하려는 명령이 어느 패키지에 속하는지 정해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "npm-scripts"
    },
    {
      "type": "related",
      "id": "npm-dependency-tree"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Workspaces | npm Docs",
      "url": "https://docs.npmjs.com/cli/v11/using-npm/workspaces/",
      "checked": "2026-12-12",
      "scope": "로컬 패키지 연결과 실행 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "공통 버튼의 내부 구현을 바꿨습니다. 그 패키지만 검사하고 앱에 미친 영향까지 확인했다고 할 수 있을까요?",
    "answer": "패키지 검사로는 앱이 조합한 속성이나 화면 배치를 놓칠 수 있습니다. 공통 버튼을 사용하는 쪽의 관련 검사도 실행합니다."
  }
}
---

한 저장소에 화면 앱과 공통 날짜 도구가 있습니다. 날짜 표시를 바꿀 때마다 새 버전을 외부에 배포해야 앱에서 시험할 수 있다면 피드백이 늦어집니다.

루트의 workspaces에 두 패키지 경로를 등록합니다. 루트에서 설치하면 로컬 작업 공간이 연결되므로 앱에서 패키지 이름으로 날짜 도구를 불러와 함께 개발할 수 있습니다.

날짜 도구의 단위 검사와 화면 앱의 통합 검사는 범위가 다릅니다. npm run test --workspace=dates로 이름이 dates인 패키지만 검사했다면 이를 사용하는 화면까지 통과했다는 뜻은 아닙니다. 공개 동작이 바뀌면 소비하는 쪽도 확인합니다.
