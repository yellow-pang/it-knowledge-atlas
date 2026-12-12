---
{
  "id": "software-configuration-management",
  "name": "소프트웨어 형상관리",
  "aliases": [
    "Software Configuration Management",
    "SCM",
    "형상관리",
    "소프트웨어 형상 관리"
  ],
  "tags": [
    "형상 식별",
    "베이스라인",
    "변경 통제",
    "형상 감사",
    "Terragrunt"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "소프트웨어 형상관리는 제품을 구성하는 항목과 버전을 식별하고, 변경을 통제하며, 실제 제품이 승인한 구성과 맞는지 확인하는 활동입니다.",
  "summary": "같은 코드도 함께 배포한 설정에 따라 다르게 작동할 수 있습니다. 어떤 조합을 승인했는지, 실제로 무엇이 나갔는지 추적할 수 있어야 차이를 찾을 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-commit"
    },
    {
      "type": "related",
      "id": "continuous-integration"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NASA Systems Engineering Handbook · 6.5 Configuration Management",
      "url": "https://www.nasa.gov/reference/6-5-configuration-management/",
      "checked": "2026-12-12",
      "scope": "6.5.1.2의 형상 식별과 기준선, 변경 관리, 상태 기록과 검증을 소프트웨어 배포 사례에 적용"
    },
    {
      "title": "NASA Software Engineering Handbook D · SWE-083",
      "url": "https://swehb.nasa.gov/spaces/SWEHBVD/pages/102695465/SWE-083%2B-%2BStatus%2BAccounting",
      "checked": "2026-12-12",
      "scope": "소프트웨어 형상 상태 기록과 변경 추적, 감사 증거"
    },
    {
      "title": "Terragrunt · Quick Start",
      "url": "https://docs.terragrunt.com/getting-started/quick-start/",
      "checked": "2026-12-12",
      "scope": "4단계의 foo와 bar에서 공통 코드를 가리키는 source와 서로 다른 inputs 비교"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "앱 A와 복습 설정 2판을 함께 배포하기로 승인했는데 실제 배포본은 앱 A와 설정 1판입니다. 기준선과 어긋난 항목은 무엇이며, 코드 이력 외에 어떤 기록을 대조할까요?",
    "answer": "승인한 조합이 기준선이며 설정이 2판 대신 1판입니다. 변경 요청과 승인 내역, 배포 대상 목록 및 실제 배포본의 버전을 대조해 어느 단계에서 달라졌는지 확인합니다."
  }
}
---

가상의 학습 앱은 복습 간격을 외부 설정 파일에서 읽습니다. 설정 1판은 ‘어려움’을 이틀 뒤에, 2판은 사흘 뒤에 다시 보여 줍니다. 같은 앱 A를 설치한 두 곳에서 복습일이 달라질 수 있습니다.

먼저 앱과 설정 파일을 각각 관리 대상으로 정하고 버전을 붙입니다. 이 작업이 형상 식별입니다. 팀이 ‘앱 A와 설정 2판’을 검토하고 이후 변경의 기준으로 승인해 기록하면 이 조합이 기준선이 됩니다.

설정을 다시 바꾸려면 누가 왜 요청했는지, 기존 일정에 어떤 영향을 주는지 살펴 승인 여부를 결정합니다. 이를 변경 통제라고 합니다. 요청이 승인됐는지, 어느 배포본에 실제 반영됐는지 기록하는 활동은 형상 상태 기록입니다.

형상 감사에서는 승인한 목록과 실제 배포본 등을 대조합니다. 앱 A만 확인하면 일치하지만 설정이 1판이면 기준선과 다릅니다. 코드 커밋 이력만으로는 외부에서 어떤 설정을 함께 넣었는지 알 수 없습니다.

서버 구성을 관리하는 도구 Terragrunt의 입문 예제에서는 두 폴더가 같은 코드를 가리키지만 파일에 쓸 문구를 서로 다르게 지정합니다. 결과를 재현하려면 두 폴더가 참조한 코드 버전과 각 폴더에서 넘긴 입력값을 함께 알아야 합니다.
