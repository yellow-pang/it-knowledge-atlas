---
{
  "id": "npm-peer",
  "name": "호스트와의 호환 조건",
  "aliases": [
    "peerDependencies"
  ],
  "tags": [
    "npm"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "peerDependencies는 플러그인 등이 함께 사용할 호스트 패키지의 호환 버전 범위를 표현합니다.",
  "summary": "호스트와 공유할 인터페이스가 어떤 버전에서 작동하는지 알립니다. 설치가 성공해도 선언한 모든 버전의 동작을 확인했다는 뜻은 아닙니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "npm-dependency-types"
    },
    {
      "type": "prerequisite",
      "id": "npm-version-range"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "package.json | npm Docs",
      "url": "https://docs.npmjs.com/cli/v11/configuring-npm/package-json/",
      "checked": "2026-12-12",
      "scope": "플러그인 호환 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "편집기 4.2에서 처음 생긴 기능을 쓰는데 ^4.0.0을 지원한다고 선언했습니다. 어떤 사용자가 문제를 만날까요?",
    "answer": "4.0과 4.1 사용자도 범위 안입니다. 필요한 기능이 생긴 버전부터 지원하도록 최솟값을 조정하고 확인해야 합니다."
  }
}
---

편집기 4에서만 제공하는 메뉴 등록 기능으로 확장을 만들었습니다. 사용자의 앱은 편집기 3을 쓰고 있습니다. 확장 안에 4를 별도로 설치해도 사용자가 보고 있는 편집기 3에 새 메뉴가 생기지는 않습니다.

확장의 peerDependencies에 호환되는 편집기 범위를 명시합니다. 그러면 패키지 관리자가 앱이 선택한 버전과 확장이 요구하는 조건을 함께 고려할 수 있습니다.

두 확장이 서로 다른 주 버전만 허용한다면 단순히 둘을 모두 설치하기 어려울 수 있습니다. 실제로 지원하는 버전과 각 확장의 호환 범위를 대조한 뒤 조합을 정합니다.
