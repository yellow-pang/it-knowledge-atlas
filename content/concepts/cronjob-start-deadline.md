---
{
  "id": "cronjob-start-deadline",
  "name": "크론잡의 지연 시작 기한",
  "aliases": [
    "startingDeadlineSeconds",
    "누락된 예약"
  ],
  "tags": [
    "지연 허용",
    "일정 복구"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "크론잡의 지연 시작 기한은 원래 예약한 시각을 놓친 경우 얼마 동안 늦게라도 해당 회차의 Job을 만들 수 있는지 정한 값입니다.",
  "summary": "예약 시각부터 지난 시간을 기준으로 합니다. 이미 시작한 계산이 얼마나 오래 실행돼도 되는지는 다른 기준으로 관리합니다.",
  "relations": [
    {
      "id": "kubernetes-cronjob",
      "type": "prerequisite"
    },
    {
      "id": "cronjob-concurrency",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · CronJob",
      "url": "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/",
      "scope": "기한을 넘긴 회차의 건너뛰기, 이후 일정 처리와 컨트롤러의 주기적 검사",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "1분까지 늦게 시작해도 되는 작업이 예약 40초 뒤 생성되어 3분 동안 실행됐습니다. 시작 기한을 어겼나요?",
    "answer": "생성 시점의 지연은 40초로 1분 이내입니다. 실행에 걸린 3분은 시작 기한과 별도로 판단합니다."
  }
}
---

오전 8시에 버스 도착 예측을 배포합니다. 예측은 5분 넘게 늦으면 가치가 떨어지므로 startingDeadlineSeconds를 300으로 정했습니다. 제어 기능이 일시적으로 멈춰 8시 2분에 회복되면 아직 120초밖에 지나지 않았습니다.

이때 다른 조건을 만족하면 8시 회차의 Job을 만들 수 있습니다. 8시 7분에야 확인하면 이미 420초가 지나 해당 회차를 건너뜁니다. 이후의 정기 일정까지 모두 취소되는 것은 아닙니다.

시작 기한 안에 만든 Job이 5분 넘게 실행된다고 해서 이 설정이 작업을 종료하지는 않습니다. 파드가 준비되는 시간도 별도로 걸립니다. 몇 초 이내처럼 지나치게 짧은 기한은 컨트롤러가 점검하기 전에 지나갈 수 있습니다.
