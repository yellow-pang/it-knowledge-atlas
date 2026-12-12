---
{
  "id": "cpu-scheduling",
  "name": "CPU 스케줄링과 대기 시간",
  "aliases": [
    "CPU Scheduling",
    "CPU 스케줄링",
    "FCFS",
    "선입 선처리"
  ],
  "tags": [
    "준비 큐",
    "반환 시간",
    "대기 시간",
    "선착순"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "CPU 스케줄링은 실행할 준비가 된 여러 작업 중 어느 작업에 CPU를 줄지 정하는 일입니다.",
  "summary": "같은 두 작업을 모두 끝내는 데 걸리는 시간이 같아도 작업별 대기 시간은 순서에 따라 달라집니다. 먼저 온 작업부터 실행하는 방식을 FCFS라고 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "process-state"
    },
    {
      "type": "related",
      "id": "queue"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "UIC Operating Systems · CPU Scheduling",
      "url": "https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/6_CPU_Scheduling.html",
      "checked": "2026-12-12",
      "scope": "6.2~6.3.1 반환 시간과 준비 큐 대기 시간, 도착순 실행과 긴 작업의 영향"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "CPU 하나에서 A는 시각 0에 도착해 6밀리초, B는 시각 2에 도착해 3밀리초 계산합니다. 단위는 밀리초이며 전환 비용과 입출력이 없습니다. 도착 순서대로 끝까지 실행하면 B의 대기 시간과 반환 시간은 얼마인가요?",
    "answer": "B는 시각 6에 시작해 9에 끝납니다. 대기 시간은 6 − 2 = 4밀리초, 반환 시간은 9 − 2 = 7밀리초입니다."
  }
}
---

CPU는 하나입니다. 시각 0에 도착한 A는 8밀리초, 시각 1에 도착한 B는 2밀리초 동안 계산합니다. 입출력과 작업 전환 비용은 없고, 밀리초는 1초의 천분의 일입니다.

도착 순서대로 한 작업의 계산이 끝날 때까지 실행하면 A는 시각 0부터 8까지, B는 8부터 10까지 실행합니다. B가 먼저 끝나려면 짧은 작업이 왔을 때 A를 잠시 멈추는 등 다른 정책이 필요합니다.

실행 준비를 마치고 줄에 서 있던 시간이 대기 시간입니다. A는 바로 시작해 0밀리초, B는 시각 1부터 8까지 기다려 7밀리초입니다. 평균은 3.5밀리초입니다.

도착부터 완료까지를 세면 반환 시간이 됩니다. B의 반환 시간은 10에서 도착 시각 1을 뺀 9밀리초입니다. 이 중 2밀리초는 실제 계산에 썼습니다.
