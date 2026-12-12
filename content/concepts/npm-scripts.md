---
{
  "id": "npm-scripts",
  "name": "패키지 실행 스크립트",
  "aliases": [
    "npm run"
  ],
  "tags": [
    "npm"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "npm run은 패키지의 scripts에 이름을 붙여 둔 명령을 해당 패키지의 환경에서 실행합니다.",
  "summary": "로컬에 설치한 실행 파일 경로를 사용할 수 있고 명령은 패키지의 루트에서 실행됩니다. 팀과 자동 검사에서 같은 실행 규칙을 공유할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "npm-dependency-types"
    },
    {
      "type": "related",
      "id": "continuous-integration"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "npm-run | npm Docs",
      "url": "https://docs.npmjs.com/cli/v11/commands/npm-run/",
      "checked": "2026-12-12",
      "scope": "실행 위치와 실행 파일 경로"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "내 컴퓨터의 전역 도구로만 검사하면 통과하지만 팀 명령으로는 실패합니다. 무엇을 대조할까요?",
    "answer": "프로젝트의 로컬 도구 버전과 전역 버전, scripts에 적힌 옵션과 상대 경로의 기준을 대조합니다."
  }
}
---

코드 형식을 확인하는 도구를 프로젝트 안에만 설치했습니다. 터미널에서 도구 이름을 직접 입력하면 찾지 못하는데 npm run format으로는 잘 작동합니다.

npm이 스크립트를 시작할 때 node_modules/.bin을 실행 파일 검색 경로에 포함하기 때문입니다. 팀원이 같은 버전을 설치했다면 각자 전역 도구를 따로 맞추는 수고를 줄일 수 있습니다.

하위 폴더에서 명령을 시작해도 스크립트는 해당 패키지의 루트를 기준으로 실행됩니다. 검사 대상이 예상보다 많다면 스크립트에 적힌 상대 경로를 그 위치에서 해석해 봅니다. 추가 옵션은 -- 뒤에 넘길 수 있습니다.
