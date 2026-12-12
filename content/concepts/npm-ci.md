---
{
  "id": "npm-ci",
  "name": "npm ci 의존성 설치",
  "aliases": [
    "npm ci",
    "클린 설치",
    "잠금 파일 설치"
  ],
  "tags": [
    "package-lock.json",
    "package.json",
    "node_modules",
    "빌드 환경"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "npm ci는 프로젝트가 기록해 둔 잠금 파일을 기준으로 필요한 패키지 묶음을 새로 설치하는 npm 명령입니다.",
  "summary": "개발자가 새 라이브러리를 추가하고 설치에 필요한 기록을 일부만 제출하면 본인 컴퓨터에서는 앱이 돌아가도 자동 검사에서 실패할 수 있습니다. 두 파일이 함께 바뀌어야 하는 이유를 살펴봅니다.",
  "relations": [
    {
      "type": "related",
      "id": "software-configuration-management"
    },
    {
      "type": "related",
      "id": "continuous-integration"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "npm CLI v11 · npm ci",
      "url": "https://docs.npmjs.com/cli/v11/commands/npm-ci/",
      "checked": "2026-12-12",
      "scope": "잠금 파일 필요 조건, 선언과 잠금 정보가 맞지 않을 때의 종료 동작, 기존 설치 폴더 제거와 설치 옵션"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "개발자가 새 의존성을 package.json에만 추가했습니다. 잠금 파일에 해당 항목이 없고 개발자의 node_modules에는 이미 설치돼 있습니다. 별도 검사 환경에서 npm ci가 실패한다면 무엇을 확인하고 어떻게 바로잡을까요?",
    "answer": "선언한 의존성과 잠금 기록이 일치하는지 확인합니다. 의도한 변경이면 같은 설치 옵션으로 잠금 파일을 갱신하고 두 파일을 함께 검토한 뒤 새 환경에서 설치를 확인합니다. 개발자 폴더에 이미 설치된 사실은 잠금 기록을 대신하지 못합니다."
  }
}
---

package.json에는 프로젝트가 직접 요구하는 패키지와 허용할 버전 범위 등이 들어갑니다. package-lock.json에는 설치할 때 결정된 구체적인 패키지 버전과 그 패키지가 필요로 하는 다른 패키지의 정보가 기록됩니다.

개발자가 새 라이브러리를 추가했지만 package.json만 제출했습니다. 잠금 파일에는 필요한 새 항목이 없습니다. 이때 npm ci는 두 파일을 맞추려고 잠금 파일을 고쳐서 진행하지 않고 오류를 알립니다.

의도한 추가라면 개발 환경에서 패키지와 잠금 정보를 함께 갱신하고 변경 내용을 확인합니다. 그런 다음 별도 작업 폴더에서 같은 설치 설정으로 npm ci를 실행해 새로 설치되는지 확인할 수 있습니다.

기존 node_modules 폴더는 설치 전에 제거되므로 그 안에 직접 고친 내용을 보관하면 사라질 수 있습니다. 설치에 영향을 주는 옵션도 맞춰야 합니다. 같은 잠금 파일을 쓴다고 운영체제와 실행 환경까지 같아지는 것은 아닙니다.
