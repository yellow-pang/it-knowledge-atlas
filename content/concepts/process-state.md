---
{
  "id": "process-state",
  "name": "프로세스의 실행·준비·대기",
  "aliases": [
    "프로세스 상태",
    "Process State",
    "실행 상태",
    "대기 상태"
  ],
  "tags": [
    "스케줄링",
    "입출력",
    "준비 상태"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "운영체제는 프로세스가 지금 실행 중인지, CPU를 받으면 바로 실행할 수 있는지, 다른 사건을 기다려야 하는지를 상태로 구분합니다.",
  "summary": "화면에서 멈춰 보이는 두 작업 중 하나는 CPU를 기다리고 다른 하나는 파일 읽기가 끝나기를 기다릴 수 있습니다. 먼저 무엇이 해결돼야 진행할 수 있는지 살펴보세요.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "process"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OSTEP 4.4 · 프로세스 상태",
      "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf",
      "checked": "2026-12-12",
      "scope": "실행·준비·대기의 구별, 입출력 완료와 실행 차례"
    },
    {
      "title": "Linux man-pages · proc_pid_stat(5)",
      "url": "https://man7.org/linux/man-pages/man5/proc_pid_stat.5.html",
      "checked": "2026-12-12",
      "scope": "state 필드와 R·S·Z 상태 표기"
    },
    {
      "title": "Linux man-pages · ps(1)",
      "url": "https://man7.org/linux/man-pages/man1/ps.1.html",
      "checked": "2026-12-12",
      "scope": "PROCESS STATE CODES에서 R의 실행 중·실행 가능 의미"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "CPU 한 개에서 A가 파일 읽기를 기다리는 동안 B가 실행 중입니다. 읽기가 끝났지만 B가 계속 실행한다면 A는 어떤 상태로 바뀔까요? 언제 다시 실행될까요?",
    "answer": "A는 파일 읽기 완료를 기다리던 대기 상태에서 준비 상태로 바뀝니다. 필요한 데이터가 도착해도 운영체제가 A에 CPU를 배정해야 실행 상태가 됩니다."
  },
  "comparisonTable": {
    "caption": "한 작업이 다시 진행하려면",
    "columns": [
      "상태",
      "현재 상황",
      "다음 조건"
    ],
    "rows": [
      [
        "실행",
        "CPU 사용 중",
        "이미 진행 중"
      ],
      [
        "준비",
        "실행 가능",
        "CPU 배정"
      ],
      [
        "대기",
        "파일 읽기 완료를 기다림",
        "입력 완료 후 준비"
      ]
    ]
  }
}
---

한 번에 한 작업만 실행하는 CPU와 실행 흐름이 하나씩인 검색 프로그램 두 개를 가정합니다. A는 CPU에서 검색어를 비교하고 B는 계산할 준비를 마쳤지만 차례를 기다립니다. A는 실행, B는 준비 상태입니다.

A가 디스크에만 있는 다음 쪽을 요청합니다. 읽기가 끝나기 전에는 다음 비교를 할 수 없어 A는 대기 상태로 옮겨 갑니다. 운영체제는 그동안 준비 상태인 B를 선택해 실행할 수 있습니다.

디스크가 읽기를 마치면 A는 다시 실행 가능한 준비 상태가 됩니다. B가 계속 실행 중이라면 A가 곧바로 CPU를 쓴다고 단정할 수 없습니다. 운영체제가 A를 선택해야 실행 상태가 됩니다.

이 세 상태는 진행 조건을 배우기 위한 단순한 모형입니다. 실제 Linux 도구에서는 실행 중인 작업과 실행 가능한 작업이 모두 R로 표시될 수 있습니다.
