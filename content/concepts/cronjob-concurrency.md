---
{
  "id": "cronjob-concurrency",
  "name": "크론잡의 동시 실행 정책",
  "aliases": [
    "concurrencyPolicy",
    "Forbid",
    "Replace"
  ],
  "tags": [
    "실행 중첩",
    "예약 처리"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "크론잡의 동시 실행 정책은 다음 예약 시각에 같은 크론잡이 만든 이전 Job이 아직 실행 중일 때 새 회차를 처리하는 기준입니다.",
  "summary": "기존 작업을 유지한 채 겹쳐 실행하거나 새 회차를 일단 건너뛰거나 실행 중인 작업을 새 작업으로 교체할 수 있습니다.",
  "relations": [
    {
      "id": "kubernetes-cronjob",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · CronJob",
      "url": "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/",
      "scope": "Allow와 Forbid 및 Replace의 처리와 같은 CronJob에만 적용되는 범위",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "서로 다른 크론잡 두 개에 Forbid를 지정했습니다. 같은 저장소에 동시에 쓸 가능성이 없어질까요?",
    "answer": "각자 만든 Job 사이의 중첩만 제한합니다. 두 크론잡이 공유하는 자원에는 별도 조정 수단이 필요합니다."
  }
}
---

10분마다 현황판을 갱신하는데 첫 계산이 14분 걸립니다. 오전 9시에 시작한 Job은 9시 10분에 아직 끝나지 않았습니다. 새 회차와 기존 회차가 같은 표를 수정한다면 마지막에 끝난 옛 계산이 새 결과를 덮을 수 있습니다.

기본값 Allow는 중첩을 허용합니다. Forbid는 기존 작업이 진행 중이면 그 시각에 새 Job을 만들지 않습니다. 빠진 회차를 나중에 시작할지는 기한도 영향을 줍니다. Replace는 진행 중인 작업을 새 회차로 교체합니다.

교체한다고 해서 이전 작업이 쓰던 자료가 스스로 원상 복구되지는 않습니다. 또 이 정책은 한 크론잡에서 생성한 Job끼리만 적용됩니다. 같은 표에 쓰는 다른 크론잡이나 수동 실행까지 조율하려면 별도 절차가 필요합니다.
