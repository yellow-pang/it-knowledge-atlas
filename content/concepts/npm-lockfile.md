---
{
  "id": "npm-lockfile",
  "name": "설치 트리를 기록한 잠금 파일",
  "aliases": [
    "package-lock.json"
  ],
  "tags": [
    "npm"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "package-lock.json은 npm이 결정한 의존성 트리의 구체적인 버전과 설치에 필요한 정보를 기록합니다.",
  "summary": "직접 선언한 범위만으로 알기 어려운 하위 패키지의 선택까지 남깁니다. 같은 조건에서 팀원들이 동일한 트리를 다시 구성하는 데 쓰입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "npm-version-range"
    },
    {
      "type": "related",
      "id": "npm-ci"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "package-lock.json | npm Docs",
      "url": "https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/",
      "checked": "2026-12-12",
      "scope": "생성 목적과 기록 내용"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "직접 쓰는 패키지의 버전은 같지만 동료 환경에서만 하위 모듈 오류가 납니다. 무엇을 비교할까요?",
    "answer": "양쪽의 잠금 파일과 실제 설치 트리에서 하위 모듈의 버전과 경로를 비교합니다. 실행 환경 차이도 확인합니다."
  }
}
---

앱은 도구 A를 쓰고 A는 다시 도구 B를 씁니다. 지난주 A를 설치할 때 B는 1.2.0이었고 이번 주 같은 범위 안에 1.2.1이 나왔습니다. 앱의 선언 파일에는 B라는 이름조차 없습니다.

잠금 파일을 함께 관리하면 동료가 어떤 B로 검사를 통과했는지 확인할 수 있습니다. 하위 버전이 달라진 변경도 검토할 수 있어 원인 추적이 수월합니다.

의존성 선언을 고친 뒤 잠금 파일을 갱신하지 않으면 npm ci가 불일치로 중단될 수 있습니다. 잠금 파일이 같아도 운영체제나 런타임 차이까지 없어지는 것은 아니므로 실행 환경도 함께 기록합니다.
