---
{
  "id": "round-robin",
  "name": "라운드 로빈 스케줄링",
  "aliases": [
    "Round Robin",
    "RR",
    "라운드로빈",
    "순환 할당"
  ],
  "tags": [
    "시간 할당량",
    "시분할",
    "선점"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "라운드 로빈은 준비된 작업마다 한 번에 쓸 수 있는 CPU 시간을 제한하고, 시간이 다 된 작업을 대기열 뒤로 보내는 방식입니다.",
  "summary": "긴 계산 중에도 다른 작업이 차례를 얻습니다. 한 차례의 시간을 짧게 하면 뒤쪽 작업이 더 일찍 시작할 수 있지만 작업을 바꾸는 비용도 자주 듭니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "cpu-scheduling"
    },
    {
      "type": "related",
      "id": "context-switch"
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
      "scope": "6.3.4 Round Robin의 시간 할당량, 준비 큐 복귀와 문맥 교환 비용"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 CPU에서 A, B가 시각 0부터 순서대로 준비돼 있고 필요한 계산 시간은 각각 5, 3밀리초입니다. 시간 할당량은 2밀리초이고 입출력과 전환 비용은 없습니다. 두 작업의 실행 순서와 종료 시각은 어떻게 될까요?",
    "answer": "A가 2, B가 2, A가 2, B가 1, A가 1밀리초씩 씁니다. B는 시각 7에, A는 시각 8에 끝납니다."
  }
}
---

한 CPU에서 A와 B가 시각 0부터 이 순서로 기다립니다. A에는 5밀리초, B에는 3밀리초의 계산이 필요합니다. 전환 비용과 입출력은 생략합니다.

한 차례의 상한인 시간 할당량을 2밀리초로 정합니다. A가 먼저 2밀리초를 쓰면 3밀리초가 남습니다. A는 뒤로 가고 B가 2밀리초를 써서 1밀리초가 남습니다.

A가 다시 2밀리초를 쓰면 시각 6입니다. B는 남은 1밀리초만 쓰고 시각 7에 끝납니다. A가 즉시 이어받아 8에 끝납니다. B가 상한을 채울 때까지 기다릴 필요는 없습니다.

시간 할당량이 5밀리초라면 A가 첫 차례에 끝나고 나서야 B가 시작합니다. 반대로 너무 짧게 정하면 작업을 바꿀 때 실행 상태를 저장하고 복원하는 비용의 비중이 커질 수 있습니다.
