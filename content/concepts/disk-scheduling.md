---
{
  "id": "disk-scheduling",
  "name": "디스크 스케줄링",
  "aliases": [
    "Disk Scheduling",
    "디스크스케줄링",
    "SSTF",
    "SCAN"
  ],
  "tags": [
    "헤드 이동",
    "엘리베이터 알고리즘",
    "기아"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "디스크 스케줄링은 대기 중인 저장장치 입출력 요청을 어떤 순서로 처리할지 정하는 일입니다.",
  "summary": "회전식 하드 디스크에서는 읽기 장치가 현재 위치에서 다음 위치까지 이동하는 시간이 듭니다. 가까운 요청부터 처리하는 방법과 이동 방향을 유지하는 방법을 비교할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "secondary-storage"
    },
    {
      "type": "related",
      "id": "cpu-scheduling"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "UIC Operating Systems · Mass Storage",
      "url": "https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/10_MassStorage.html",
      "checked": "2026-12-12",
      "scope": "디스크 탐색 시간과 FCFS, SSTF, SCAN의 요청 선택 기준"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "회전식 디스크의 헤드가 50번에 있고 90, 45, 60번을 요청한 순서대로 대기 중입니다. 번호 차이를 이동 거리로 보면 FCFS와 SSTF는 각각 얼마나 이동하나요? SSTF에서 먼 요청이 늦어질 수 있는 이유는 무엇인가요?",
    "answer": "FCFS는 90, 45, 60 순으로 100을 이동합니다. SSTF는 45, 60, 90 순으로 50을 이동합니다. 매번 가까운 곳부터 고르므로 새 요청이 계속 가까이 오면 먼 요청이 밀릴 수 있습니다."
  },
  "comparisonTable": {
    "caption": "50번에서 고르는 첫 요청",
    "columns": [
      "규칙",
      "판단 기준",
      "첫 요청"
    ],
    "rows": [
      [
        "FCFS",
        "먼저 도착",
        "90번"
      ],
      [
        "SSTF",
        "가장 가까운 위치",
        "45번"
      ],
      [
        "SCAN 증가 방향",
        "진행 방향에서 처음 만남",
        "60번"
      ]
    ]
  }
}
---

회전식 디스크의 기록 위치를 번호로 단순화합니다. 데이터를 읽는 헤드가 50번에 있고 90, 45, 60번 요청이 이 순서로 기다립니다. 번호 차이만큼 이동 비용이 든다고 가정합니다.

도착순(FCFS)으로 처리하면 50에서 90까지 40, 다시 45까지 45, 마지막 60까지 15를 움직입니다. 이동 거리의 합은 100입니다.

현재 위치에서 가장 가까운 요청을 고르는 SSTF는 45, 60, 90 순서로 처리합니다. 이동 거리는 5 + 15 + 30 = 50입니다. 가까운 요청이 계속 들어오면 먼 요청은 오래 기다릴 수 있습니다.

SCAN은 한쪽 끝까지 가며 지나치는 요청을 처리한 뒤 방향을 바꿉니다. 번호가 커지는 방향이라면 60과 90을 먼저 처리하고 돌아오는 길에 45를 처리합니다. 물리적 헤드가 없는 SSD에는 이 이동 거리 계산을 그대로 적용할 수 없습니다.
