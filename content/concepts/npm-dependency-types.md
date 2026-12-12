---
{
  "id": "npm-dependency-types",
  "name": "실행 의존성과 개발 의존성",
  "aliases": [
    "devDependencies"
  ],
  "tags": [
    "npm"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "dependencies와 devDependencies는 패키지를 사용하는 데 필요한 의존성과 개발 과정에서 사용하는 의존성을 나누는 항목입니다.",
  "summary": "개발 환경에 둘 다 설치돼 있으면 잘못된 분류가 드러나지 않을 수 있습니다. 실제 배포 과정에서 무엇을 설치하고 실행하는지 기준을 세웁니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "npm-lockfile"
    },
    {
      "type": "related",
      "id": "npm-ci"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "package.json | npm Docs",
      "url": "https://docs.npmjs.com/cli/v11/configuring-npm/package-json/",
      "checked": "2026-12-12",
      "scope": "패키지 의존성 분류"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "테스트 도구를 개발 의존성에 넣었더니 배포 전 검사에서 명령을 찾지 못합니다. 분류를 바꾸기 전에 무엇을 볼까요?",
    "answer": "검사를 실행하는 단계에서 개발 의존성을 생략했는지 봅니다. 테스트 단계에는 설치하고 최종 실행 환경에서만 제외할 수 있습니다."
  }
}
---

서버가 시작될 때 설정 파일을 읽는 모듈과 개발자가 소스 형식을 맞추는 도구를 설치했습니다. 둘 다 개발 환경에서는 잘 실행됩니다. 배포할 때는 개발 의존성을 생략합니다.

설정 모듈이 devDependencies에만 있으면 운영 서버에서 시작부터 모듈을 찾지 못할 수 있습니다. 서버가 실행 중 직접 불러오는 모듈은 dependencies에 선언해야 합니다.

소스를 실행 파일로 만드는 도구는 최종 서버에 없어도 빌드 중에는 필요할 수 있습니다. 언제 개발 의존성을 빼는지 확인합니다. 준비 단계부터 생략하면 실행 파일 자체가 만들어지지 않을 수 있습니다.
