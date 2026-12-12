---
{
  "id": "npm-dependency-tree",
  "name": "의존성 경로 추적",
  "aliases": [
    "npm explain"
  ],
  "tags": [
    "npm"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "npm explain은 설치된 패키지가 프로젝트에 들어오게 된 의존성 경로를 설명하는 명령입니다.",
  "summary": "직접 선언하지 않은 도구도 다른 패키지가 요구할 수 있습니다. 같은 이름이 여러 위치에 있을 때는 설치된 경로까지 지정해 이유를 구별합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "npm-lockfile"
    },
    {
      "type": "related",
      "id": "npm-dependency-types"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "npm-explain | npm Docs",
      "url": "https://docs.npmjs.com/cli/v11/commands/npm-explain/",
      "checked": "2026-12-12",
      "scope": "패키지 설치 이유와 경로"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "간접 패키지 하나가 사라질지 예측하려고 상위 도구 하나만 확인했습니다. 어떤 경우에 예측이 틀릴까요?",
    "answer": "다른 상위 패키지도 같은 도구를 요구하면 남을 수 있습니다. 해당 사본으로 이어지는 다른 의존 경로를 살핍니다."
  }
}
---

앱의 선언 파일에는 이미지 변환기만 적혀 있는데 설치 목록에서 색상 도구가 발견됐습니다. 파일을 쓰는 코드가 없다고 바로 불필요하다고 판단하면 변환기가 실행되지 않을 수 있습니다.

npm explain에 색상 패키지 이름을 주고 어느 상위 도구가 어떤 버전을 요구하는지 봅니다. 같은 도구를 문서 생성기도 사용한다면 서로 다른 요구 범위 때문에 두 사본이 생길 수 있습니다.

특정 사본의 설치 경로를 인수로 주면 그 위치에 놓인 이유를 좁혀 볼 수 있습니다. 설치 경로를 알게 됐다고 사용자가 받는 웹 파일에 모두 포함됐다는 뜻은 아니므로 배포 크기는 별도로 확인합니다.
