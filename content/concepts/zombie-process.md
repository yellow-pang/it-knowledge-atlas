---
{
  "id": "zombie-process",
  "name": "좀비 프로세스",
  "aliases": [
    "Zombie Process",
    "좀비프로세스",
    "Defunct Process"
  ],
  "tags": [
    "waitpid",
    "종료 상태",
    "프로세스 회수"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "좀비 프로세스는 실행은 끝났지만 부모가 종료 결과를 아직 회수하지 않아 운영체제에 최소한의 정보가 남은 프로세스입니다.",
  "summary": "파일 변환은 끝났어도 부모 프로그램이 성공 여부를 아직 확인하지 않았을 수 있습니다. Linux는 부모가 결과를 읽을 수 있도록 종료한 자식의 번호와 종료 상태 등을 잠시 보관합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "parent-child-process"
    },
    {
      "type": "prerequisite",
      "id": "process-state"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · wait(2)",
      "url": "https://man7.org/linux/man-pages/man2/wait.2.html",
      "checked": "2026-12-12",
      "scope": "종료 결과 대기와 회수, 좀비가 보관하는 정보, 자동 회수 설정의 예외"
    },
    {
      "title": "Linux man-pages · proc_pid_stat(5)",
      "url": "https://man7.org/linux/man-pages/man5/proc_pid_stat.5.html",
      "checked": "2026-12-12",
      "scope": "상태 필드의 Z와 대기 상태 구분"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "표지 변환을 끝낸 자식이 Linux에서 Z로 표시됩니다. 무엇이 남아 있고 부모가 어떤 일을 해야 할까요? 파일 읽기를 기다리는 프로세스와 비교해 보세요.",
    "answer": "자식의 PID와 종료 상태 등 최소 기록이 남았습니다. 부모가 waitpid 등으로 종료 결과를 회수하면 정리됩니다. 입력 대기 중인 작업은 다시 실행될 수 있지만 좀비는 이미 종료됐습니다."
  }
}
---

부모가 책 표지를 변환할 자식 하나를 만들었습니다. 자식은 변환에 성공해 종료하고 부모는 다른 요청을 처리합니다. 여기서는 부모가 직접 자식의 종료 결과를 회수하는 일반적인 설정을 가정합니다.

자식은 이미 실행을 마쳤습니다. 다만 부모는 나중에 어떤 자식이 어떤 결과로 끝났는지 알아야 합니다. 이를 위해 자식의 PID와 종료 상태 등을 보관하므로 Linux의 프로세스 목록에서 자식이 Z로 보일 수 있습니다.

부모가 waitpid로 그 자식의 종료 결과를 받아 회수를 마치면 남아 있던 기록도 정리됩니다. 자식이 끝나기 전에 부모가 먼저 기다리기 시작할 수도 있습니다.

입력을 기다리는 프로세스는 조건이 맞으면 다시 실행될 수 있지만 좀비는 실행을 재개하지 않습니다. 회수하지 않은 기록이 계속 쌓이면 새 프로세스에 필요한 관리 공간이 부족해질 수 있어 자식의 생성과 회수를 함께 설계합니다.
