---
{
  "id": "monitor",
  "name": "모니터와 조건 변수",
  "aliases": [
    "Monitor",
    "모니터 동기화",
    "Condition Variable",
    "조건변수"
  ],
  "tags": [
    "상호 배제",
    "조건 대기",
    "깨우기"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "모니터는 공유 데이터와 이를 다루는 연산을 한곳에 모아 한 번에 한 실행 흐름만 내부에서 작업하게 하고, 필요한 조건을 기다릴 수 있게 하는 구조입니다.",
  "summary": "인쇄 대기열이 비었을 때 인쇄 담당자가 잠금을 쥔 채 기다리면 새 문서를 넣지 못합니다. 조건을 기다릴 때 잠금을 놓고, 깨어난 뒤 다시 얻어 대기열을 확인해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "mutex"
    },
    {
      "type": "related",
      "id": "queue"
    },
    {
      "type": "compare",
      "id": "semaphore"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "UIC Operating Systems · Process Synchronization",
      "url": "https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/5_Synchronization.html",
      "checked": "2026-12-12",
      "scope": "5.8 모니터에서 공유 상태와 연산의 결합 및 조건 변수"
    },
    {
      "title": "Python · threading",
      "url": "https://docs.python.org/3/library/threading.html",
      "checked": "2026-12-12",
      "scope": "Condition 객체의 wait·notify와 반복적인 조건 검사"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "Python의 Condition으로 빈 인쇄 대기열을 기다립니다. wait 중에는 왜 잠금을 놓아야 하나요? 한 건이 등록돼 notify가 왔어도 다시 잠금을 얻은 뒤 확인할 것은 무엇인가요?",
    "answer": "등록 스레드가 잠금을 얻고 문서를 넣을 수 있어야 합니다. 다른 인쇄 스레드가 먼저 꺼냈을 수 있으므로 대기열이 여전히 비어 있는지 확인하고 비었다면 다시 기다립니다."
  }
}
---

인쇄 대기열과 ‘넣기’, ‘꺼내기’ 연산을 한 묶음으로 관리합니다. 두 연산은 같은 잠금으로 대기열을 보호합니다. 대기열이 비어 있으면 꺼내는 쪽이 잠시 멈출 수 있도록 조건 변수를 둡니다.

Python의 Condition을 이용하는 예를 봅시다. 인쇄 스레드 A가 잠금을 얻고 빈 대기열에서 wait를 호출합니다. 잠금을 놓고 대기 상태로 들어가므로 다른 스레드가 들어올 수 있습니다.

문서 등록 스레드가 같은 잠금을 얻고 한 건을 넣은 뒤 notify로 기다리던 스레드에 알립니다. 알림을 보내는 순간에도 등록 스레드는 잠금을 갖고 있습니다. A는 잠금을 다시 얻은 뒤에야 대기에서 돌아옵니다.

사이에 다른 인쇄 스레드가 먼저 잠금을 얻어 문서를 꺼낼 수도 있습니다. A는 대기열이 비어 있는 동안 계속 기다리도록 반복해서 조건을 검사합니다. 알림 자체가 문서 한 건을 A에게 예약해 주지는 않습니다.
