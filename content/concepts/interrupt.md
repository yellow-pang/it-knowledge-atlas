---
{
  "id": "interrupt",
  "name": "입출력 인터럽트",
  "aliases": [
    "Interrupt",
    "I/O Interrupt",
    "인터럽트",
    "입출력인터럽트"
  ],
  "tags": [
    "폴링",
    "인터럽트 처리기",
    "장치 제어기"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "입출력 인터럽트는 장치가 전송 완료처럼 처리할 일이 생겼음을 CPU에 알리는 신호입니다.",
  "summary": "저장장치에 읽기를 맡긴 뒤 준비됐는지 매번 확인할 수도 있고, 완료 신호가 올 때까지 CPU가 다른 계산을 하게 할 수도 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "cpu"
    },
    {
      "type": "related",
      "id": "process-state"
    },
    {
      "type": "compare",
      "id": "system-call"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "UIC Operating Systems · I/O Systems",
      "url": "https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/13_IOSystems.html",
      "checked": "2026-12-12",
      "scope": "13.2.1~13.2.2 장치 폴링과 인터럽트 처리 흐름"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "장치가 읽기를 끝냈는지 CPU가 반복해서 검사하는 방법과 완료 시 장치가 CPU에 알리는 방법은 각각 무엇인가요? 완료까지 시간이 길 때 차이를 말해 보세요.",
    "answer": "앞은 폴링, 뒤는 인터럽트입니다. 계속 확인하는 폴링은 그동안 CPU 시간을 쓰지만 인터럽트를 이용하면 그 시간에 다른 일을 진행할 수 있습니다."
  }
}
---

전자책을 여는 프로그램이 저장장치에 읽기를 요청했습니다. 장치를 관리하는 제어기에는 읽기가 끝났는지 표시하는 곳이 있습니다.

CPU가 이 표시를 되풀이해 읽는 방식을 폴링이라고 합니다. 금방 끝날 작업은 몇 번만 확인하면 되지만, 기다림이 길어지면 확인 자체에 시간을 많이 쓸 수 있습니다.

인터럽트를 쓰면 CPU는 다른 일을 진행할 수 있습니다. 읽기를 끝낸 장치가 신호를 보내면 CPU는 신호를 받아들일 수 있는 시점에 원래 실행을 잠시 멈추고 처리에 필요한 상태를 보존합니다.

이제 운영체제의 인터럽트 처리기가 장치의 상태를 확인합니다. 처리가 끝나면 중단했던 일을 이어 갈 수 있습니다. 신호 처리에도 비용이 들어서 아주 짧은 간격으로 신호가 몰리면 폴링을 함께 쓰기도 합니다.
