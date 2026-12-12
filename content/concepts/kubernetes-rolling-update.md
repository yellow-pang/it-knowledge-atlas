---
{
  "id": "kubernetes-rolling-update",
  "name": "Kubernetes 롤링 업데이트",
  "aliases": [
    "Kubernetes Deployment",
    "Rolling Update",
    "롤링 배포",
    "쿠버네티스 배포"
  ],
  "tags": [
    "maxSurge",
    "maxUnavailable",
    "파드 교체",
    "배포 여유 용량"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "롤링 업데이트는 실행 중인 앱을 한꺼번에 교체하지 않고 새 버전의 수를 늘리면서 이전 버전의 수를 줄이는 배포 방식입니다.",
  "summary": "쿠버네티스 Deployment에서는 교체 중에 몇 개까지 사용할 수 없어도 되는지, 잠시 몇 개를 더 띄워도 되는지 따로 정합니다. 두 설정을 읽으면 배포할 때 지킬 용량과 더 필요한 자원을 추정할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "health-probes"
    },
    {
      "type": "related",
      "id": "kubernetes-service"
    },
    {
      "type": "related",
      "id": "horizontal-autoscaling"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Deployments",
      "url": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/",
      "checked": "2026-12-12",
      "scope": "Rolling Update Deployment의 Max Unavailable 내림과 Max Surge 올림, 종료 중인 파드의 자원 소비"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "목표 파드가 6개인 Deployment에서 maxUnavailable과 maxSurge를 모두 25%로 정했습니다. 다른 장애가 없는 롤링 업데이트라면 각각 몇 개로 계산되며, 사용할 수 있게 유지하려는 최소 개수와 목표를 넘어 만들 수 있는 추가 개수는 얼마인가요?",
    "answer": "6개의 25%는 1.5개입니다. maxUnavailable은 내려서 1개이므로 최소 5개를 사용 가능하게 유지합니다. maxSurge는 올려서 2개이므로 목표보다 2개를 더 만들 수 있습니다."
  },
  "comparisonTable": {
    "caption": "목표 5개에 각각 25%를 지정한 경우",
    "columns": [
      "설정",
      "소수 처리",
      "계산 결과"
    ],
    "rows": [
      [
        "maxUnavailable",
        "1.25 내림",
        "사용 불가 1개 허용"
      ],
      [
        "maxSurge",
        "1.25 올림",
        "추가 생성 2개 허용"
      ]
    ]
  }
}
---

강의 앱 파드 다섯 개를 새 버전으로 교체하려고 합니다. 쿠버네티스의 Deployment는 앱을 어떤 형태로 몇 개 실행할지 지정하고 배포를 관리하는 자원입니다. 교체 방식을 RollingUpdate로 정했습니다.

업데이트 때문에 사용할 수 없게 되어도 되는 최대 개수를 maxUnavailable로 정합니다. 목표 다섯 개에 25%를 적용하면 1.25개입니다. 이 설정은 소수점 아래를 내리므로 한 개까지 허용하고 네 개 이상은 사용 가능하게 유지하려 합니다.

목표보다 더 만들 수 있는 여유분은 maxSurge로 정합니다. 똑같이 25%라면 이번에는 1.25를 올려 두 개입니다. 기존 다섯 개를 모두 내릴 필요 없이 새 버전을 추가로 띄워 준비시킬 수 있습니다.

새 파드가 요청을 처리할 준비를 마치지 못하면 준비된 이전 파드를 계속 줄일 수 없어 교체가 지연될 수 있습니다. 배포가 느릴 때는 실행 중인 개수와 실제로 사용 가능한 개수를 나누어 봅니다.

목표 다섯 개에 여유분 두 개를 더해도 클러스터에서 파드가 늘 일곱 개 이하로 보인다는 뜻은 아닙니다. 종료를 기다리는 이전 파드가 자원을 더 쓸 수 있으므로 실제 메모리 사용량도 관찰해야 합니다.
