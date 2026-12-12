---
{
  "id": "horizontal-autoscaling",
  "name": "수평 자동 확장",
  "aliases": [
    "Horizontal Pod Autoscaling",
    "HPA",
    "오토스케일링",
    "수평 확장",
    "스케일 아웃",
    "스케일 인"
  ],
  "tags": [
    "Kubernetes",
    "복제본",
    "평균 부하",
    "목표값"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "수평 자동 확장은 측정한 부하와 목표값을 비교해 일을 나누어 처리할 실행 단위의 수를 자동으로 늘리거나 줄이는 방식입니다.",
  "summary": "서버 한 대의 사양을 높이는 방법도 있지만 같은 앱을 여러 벌 띄워 일감을 나눌 수도 있습니다. 쿠버네티스에서는 파드당 평균 부하를 이용해 필요한 파드 수를 추정할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "metrics"
    },
    {
      "type": "prerequisite",
      "id": "health-probes"
    },
    {
      "type": "related",
      "id": "load-balancing"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · Horizontal Pod Autoscaling",
      "url": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/",
      "checked": "2026-12-12",
      "scope": "Algorithm details의 목표 복제본 수 계산과 올림, 평균 지표, 허용 오차와 누락된 측정값 처리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "파드 4개의 파드당 평균 처리량이 초당 75건이고 목표는 초당 50건입니다. 모두 준비됐고 측정 누락이나 확장을 막는 조건이 없습니다. 쿠버네티스 HPA의 기본 비율 계산으로 몇 개가 필요하며, 지금보다 몇 개를 늘릴까요?",
    "answer": "현재 4개에 75÷50을 곱하면 필요한 수는 6개입니다. 기존 4개가 있으므로 2개를 더 늘립니다."
  }
}
---

공연 신청 화면을 띄운 파드 세 개가 초당 평균 70건씩 처리합니다. 각 파드에 일을 고르게 나눌 수 있고 수요가 일정하다면 전체 처리량은 초당 210건입니다.

파드당 목표 처리량을 초당 50건으로 정했습니다. 210을 50으로 나누면 4.2입니다. 파드를 네 개만 쓰면 평균 52.5건으로 목표를 넘으므로 다섯 개가 필요합니다.

쿠버네티스의 수평 파드 자동 확장기(HPA)는 이런 평균 지표를 쓸 때 현재 개수에 ‘현재 평균 ÷ 목표 평균’을 곱하고 소수점 아래를 올려 목표 개수를 구합니다. 예에서는 3 × 70 ÷ 50을 올린 5개가 전체 목표이고 추가할 수는 2개입니다.

실제 조정에는 다른 조건도 따릅니다. 목표와 거의 같으면 작은 차이를 무시할 수 있고, 아직 준비되지 않았거나 지표가 빠진 파드가 있으면 계산을 보정할 수 있습니다. 목표 개수를 정해도 새 파드가 시작되고 요청을 받기까지는 시간이 듭니다.

모든 요청이 같은 데이터베이스에서 오래 기다리는 경우도 있습니다. 앱 파드 수를 늘려도 데이터베이스 처리 능력이 그대로라면 기대한 만큼 빨라지지 않습니다.
