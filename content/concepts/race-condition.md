---
{
  "id": "race-condition",
  "name": "경쟁 상태",
  "aliases": [
    "Race Condition",
    "경쟁상태",
    "레이스 컨디션"
  ],
  "tags": [
    "공유 데이터",
    "임계 구역",
    "동시성"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "경쟁 상태는 여러 실행 흐름이 공유하는 자원을 처리하는 순서나 시점에 따라 의도와 다른 결과가 나올 수 있는 상황입니다.",
  "summary": "빈 좌석이 하나 남았을 때 두 사람이 동시에 신청하면 각각 빈 좌석을 확인하고도 두 사람 모두에게 예약을 확정해 줄 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "thread"
    },
    {
      "type": "related",
      "id": "cache-coherence"
    },
    {
      "type": "related",
      "id": "locking"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "UIC Operating Systems · Process Synchronization",
      "url": "https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/5_Synchronization.html",
      "checked": "2026-12-12",
      "scope": "공유 카운터 예제의 연산 교차와 5.2 임계 구역 문제"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "남은 한 자리를 두 스레드가 모두 비었다고 확인했습니다. 이름을 기록하는 단계만 한 번에 하나씩 실행하고, 기록한 사람에게 성공을 알립니다. 두 명이 성공하는 이유와 함께 보호할 범위는 무엇인가요?",
    "answer": "두 스레드 모두 빈자리라는 이전 판단을 바탕으로 이름을 차례로 씁니다. 자리가 비었는지 확인하는 순간부터 이름을 기록하는 순간까지 한 스레드씩 처리해야 합니다."
  }
}
---

도서관 열람실의 마지막 자리 하나를 처리하는 두 스레드가 있습니다. 각 스레드는 좌석이 비었는지 확인하고 비어 있으면 신청자 이름을 적은 뒤 성공을 알립니다. 확인과 기록이 서로 다른 단계입니다.

A가 먼저 빈 좌석을 확인하고 이름까지 기록한 다음 B가 확인하면 B는 예약할 수 없습니다. 성공 통지를 받는 사람은 한 명입니다.

이번에는 A가 빈 좌석을 확인한 직후 B도 같은 자리가 비어 있음을 확인합니다. A가 자기 이름을 적고 B도 앞서 확인한 결과대로 이름을 적으면 두 사람 모두 성공 통지를 받습니다. 마지막 기록에는 B만 남습니다.

이때는 이름을 적는 순간에만 한 명씩 차례를 지키면 두 명 모두 성공 통지를 받을 수 있습니다. 확인부터 기록까지 다른 신청이 끼어들면 안 되는 범위를 임계 구역으로 정해 함께 보호해야 합니다.
