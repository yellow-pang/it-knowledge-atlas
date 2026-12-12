---
{
  "id": "npm-version-range",
  "name": "의존성 버전 범위",
  "aliases": [
    "Caret Range",
    "Tilde Range"
  ],
  "tags": [
    "npm"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "버전 범위는 패키지 관리자가 설치 후보로 삼을 수 있는 버전들의 조건입니다.",
  "summary": "npm에서 세 숫자를 다 쓴 틸드와 캐럿은 허용하는 위쪽 경계가 다릅니다. 초기 버전의 캐럿은 첫 번째로 0이 아닌 자리도 살펴야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "semver-contract"
    },
    {
      "type": "related",
      "id": "npm-lockfile"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "GitHub - npm/node-semver: The semver parser for node (the one npm uses) · GitHub",
      "url": "https://github.com/npm/node-semver",
      "checked": "2026-12-12",
      "scope": "틸드와 캐럿 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "정식판 1.9.0은 ^1.4.2와 ~1.4.2 중 어느 조건에 들어갈까요?",
    "answer": "캐럿 범위만 만족합니다. 틸드는 이 예에서 1.5.0 미만까지만 허용합니다."
  }
}
---

기준이 1.4.2인 도구를 쓴다고 합시다. 일반 정식 버전에서 ~1.4.2는 1.4.2 이상이면서 1.5.0보다 낮은 후보를 허용합니다. 1.4.7은 범위 안이고 1.5.0은 밖입니다.

같은 시작점에 ^1.4.2를 쓰면 2.0.0 미만까지 열려 1.5.0도 후보가 됩니다. 그런데 ^0.2.3은 0.3.0 미만입니다. 앞이 0인 버전까지 주 번호만 같으면 된다고 생각하면 틀립니다.

범위 안에 있는 후보가 여럿이어도 이미 잠금 파일이 가리키는 버전이 설치될 수 있습니다. 선언에 적힌 조건과 실제 실행한 버전을 따로 확인합니다.
