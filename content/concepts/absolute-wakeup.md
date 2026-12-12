---
{
  "id": "absolute-wakeup",
  "name": "절대 시각을 기준으로 한 대기",
  "aliases": [
    "TIMER_ABSTIME",
    "clock_nanosleep"
  ],
  "tags": [
    "주기 작업",
    "시간 오차"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "절대 시각 대기는 선택한 시계에서 목표 시각을 정하고 그 시각에 이를 때까지 실행을 멈추는 방식입니다.",
  "summary": "작업이 끝날 때마다 같은 시간만큼 쉬면 작업 시간만큼 주기가 늘어납니다. 처음 정한 기준에 주기를 더해 다음 목표를 잡으면 이런 누적 오차를 줄일 수 있습니다.",
  "relations": [
    {
      "id": "monotonic-clock",
      "type": "prerequisite"
    },
    {
      "id": "cpu-scheduling",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · clock_nanosleep(2)",
      "url": "https://man7.org/linux/man-pages/man2/clock_nanosleep.2.html",
      "scope": "TIMER_ABSTIME의 절대 시각 지정과 신호 중단 후 재호출, 과거 시각의 동작",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "음악 앱이 다음 박자까지 기다리다가 신호로 중단됐습니다. 전부 다시 기다리면 왜 박자가 늦어질까요?",
    "answer": "이미 기다린 구간을 한 번 더 셉니다. 같은 절대 목표를 유지하면 중단된 동안 흐른 시간도 반영합니다."
  }
}
---

센서 값을 1초마다 기록하려는데 한 번 저장하는 데 0.2초가 걸립니다. 저장을 마칠 때마다 1초씩 쉬면 시작 시점 사이가 약 1.2초로 늘어나 시간이 갈수록 원래 계획에서 멀어집니다.

처음 시각에 1초, 2초, 3초를 차례로 더한 값을 목표로 잡아 봅니다. 리눅스에서 단조 시계와 TIMER_ABSTIME을 선택해 clock_nanosleep을 호출하면 신호로 대기가 끊겨도 같은 목표로 다시 기다릴 수 있습니다.

이미 지난 시각을 지정하면 즉시 돌아옵니다. 늦게 끝난 작업이 밀린 회차를 전부 따라잡을지 건너뛸지는 프로그램이 정합니다. 목표 시각이 돼도 CPU를 배정받기까지 지연이 생길 수 있습니다.
