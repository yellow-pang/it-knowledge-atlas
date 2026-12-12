---
{
  "id": "github-actions",
  "name": "GitHub Actions 워크플로",
  "aliases": [
    "GitHub Actions",
    "깃허브 액션",
    "GitHub Workflow"
  ],
  "tags": [
    "러너",
    "작업 의존성",
    "병렬 실행",
    "needs"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "GitHub Actions의 워크플로는 저장소에서 특정 사건이 일어났을 때 어떤 작업을 어느 실행 환경에서 어떤 순서로 진행할지 정한 자동화 절차입니다.",
  "summary": "코드 규칙 검사와 문서 링크 검사는 서로 기다릴 필요가 없습니다. 둘 다 통과한 결과만 묶으려면 검사를 독립된 작업으로 두고 마지막 작업에 두 검사를 먼저 통과해야 한다는 조건을 둡니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "continuous-integration"
    },
    {
      "type": "related",
      "id": "npm-ci"
    },
    {
      "type": "related",
      "id": "topological-sort"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "GitHub Docs · Understanding GitHub Actions",
      "url": "https://docs.github.com/en/actions/get-started/understand-github-actions",
      "checked": "2026-12-12",
      "scope": "이벤트, 워크플로 정의 경로와 실행 환경, 작업과 단계의 관계"
    },
    {
      "title": "GitHub Docs · Using jobs in a workflow",
      "url": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-jobs",
      "checked": "2026-12-12",
      "scope": "작업 식별자를 needs에 지정해 여러 선행 작업의 성공을 기다리는 방식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람 검토 전.",
  "recall": {
    "question": "lint와 docs는 독립된 작업입니다. package는 needs에 두 작업을 지정했고 별도 예외 조건은 없습니다. lint가 성공하고 docs가 실패할 때 package가 어떻게 되며, 두 검사가 실제로 동시에 시작된다고 보장할 수 있을까요?",
    "answer": "선행 작업인 docs가 실패했으므로 package는 기본적으로 건너뜁니다. lint와 docs는 서로 기다릴 필요가 없지만 사용할 러너 수나 대기 상황에 따라 실제 시작 시점은 달라질 수 있습니다."
  },
  "comparisonTable": {
    "caption": "실행 단위와 의존 관계",
    "columns": [
      "단위",
      "정하는 내용",
      "예"
    ],
    "rows": [
      [
        "워크플로",
        "언제 무엇을 실행할까?",
        "변경 제안 시 검사"
      ],
      [
        "작업",
        "어떤 작업의 성공을 기다릴까?",
        "두 검사 후 패키징"
      ],
      [
        "단계",
        "같은 러너에서 어떤 순서로 할까?",
        "설치 후 검사"
      ]
    ]
  }
}
---

변경 제안이 올라오면 검사하도록 .github/workflows 폴더의 YAML 파일에 실행 조건을 적습니다. 이 파일에 정의한 워크플로에는 하나 이상의 작업이 있고 각 작업 안에는 명령이나 재사용할 동작을 실행하는 단계들이 있습니다.

코드 검사 작업에서는 저장소 파일을 가져오고 패키지를 설치한 뒤 검사를 실행합니다. 한 작업의 단계들은 같은 실행 환경인 러너에서 순서대로 진행하므로 앞 단계가 준비한 파일을 다음 단계에서 쓸 수 있습니다.

문서 검사 작업을 별도로 두면 코드 검사와 독립적으로 실행할 수 있습니다. 한 작업에서 설치한 파일이 다른 작업에도 당연히 있다고 가정하면 안 됩니다. 각 작업에 필요한 준비를 명시합니다.

작업 식별자를 lint와 docs로 정하고 마지막 작업의 needs에 두 식별자를 지정합니다. 기본 실행 조건에서는 둘 다 성공해야 마지막 작업이 시작됩니다. 두 검사 사이에 의존성이 없어도 러너가 하나뿐이면 동시에 실행되지는 않을 수 있습니다.
