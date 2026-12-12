---
{
  "id": "kubernetes-cronjob",
  "name": "Kubernetes 크론잡",
  "aliases": [
    "CronJob",
    "예약 잡"
  ],
  "tags": [
    "정기 실행",
    "시간대"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Kubernetes 크론잡은 정해진 달력 일정에 맞춰 Job을 만들도록 관리하는 리소스입니다.",
  "summary": "시각을 해석할 시간대와 한 회차에 실행할 작업을 함께 정합니다. 예약마다 정확히 한 번만 실행된다는 보장은 없어 중복이나 누락도 고려합니다.",
  "relations": [
    {
      "id": "kubernetes-job",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Kubernetes · CronJob",
      "url": "https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/",
      "scope": "일정 문법과 timeZone 필드, 예약 시각마다 Job 생성을 시도하는 동작의 한계",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "매일 자정에 실행하도록 했는데 운영 환경에서 날짜가 어긋납니다. 일정을 바꾸기 전에 무엇을 확인할까요?",
    "answer": "timeZone을 명시했는지와 실제 적용되는 시간대를 확인합니다. 지정하지 않으면 스케줄을 해석하는 컨트롤러의 현지 시간대가 기준이 됩니다."
  }
}
---

매일 서울 시각 오전 9시에 재고 현황을 집계하려 합니다. 일정 표현식 0 9 * * *에서 앞 두 자리는 분과 시입니다. timeZone에 Asia/Seoul을 명시하면 일정을 어느 지역의 시각으로 해석할지 정할 수 있습니다.

크론잡은 예약에 맞춰 Job을 만들고 Job은 실제 계산을 맡을 파드를 관리합니다. 예약 시각에 Job이 생겨도 노드 배치와 이미지 준비가 늦어지면 프로그램의 실제 시작 시각은 달라질 수 있습니다.

제어 구성 요소가 중단되거나 다시 동작하는 과정에서 한 회차가 빠지거나 중복으로 실행될 수도 있습니다. 집계 결과에 대상 날짜를 붙이고 같은 날짜를 두 번 처리해도 금액이 중복 합산되지 않도록 준비합니다.
