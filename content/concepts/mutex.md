---
{
  "id": "mutex",
  "name": "뮤텍스와 상호 배제",
  "aliases": [
    "Mutex",
    "뮤텍스",
    "상호 배제",
    "Mutual Exclusion"
  ],
  "tags": [
    "잠금 소유권",
    "임계 구역",
    "동기화"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "뮤텍스는 한 번에 하나의 스레드만 잠금을 소유하게 해 여러 스레드가 같은 임계 구역에 동시에 들어가는 일을 막는 동기화 수단입니다.",
  "summary": "마지막 좌석을 예약할 때 신청자들이 같은 잠금을 쓰면 한 명이 확인하고 기록하는 동안 다른 사람은 기다립니다. 다음 사람이 잠금을 얻은 뒤에는 좌석을 새로 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "race-condition"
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
      "scope": "5.5 뮤텍스 획득과 해제에 따른 임계 구역 보호"
    },
    {
      "title": "POSIX · pthread_mutex_lock",
      "url": "https://man7.org/linux/man-pages/man3/pthread_mutex_lock.3p.html",
      "checked": "2026-12-12",
      "scope": "기본 잠금 획득과 소유 스레드의 해제"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "A와 B가 같은 좌석의 확인과 기록을 각각 자기 뮤텍스로 보호합니다. 두 명의 중복 예약을 막을 수 있나요? 같은 뮤텍스를 사용하면 뒤에 잠금을 얻은 B는 무엇을 해야 하나요?",
    "answer": "별개의 잠금은 동시에 얻을 수 있어 중복을 막지 못합니다. 같은 잠금을 쓰면 B는 획득 후 좌석을 다시 확인하고, 이미 차 있으면 예약을 거절한 뒤 잠금을 풉니다."
  }
}
---

좌석 7의 예약 상태를 보호하는 뮤텍스가 하나 있습니다. 두 스레드 A와 B는 POSIX 방식의 뮤텍스를 사용하며 잠금을 얻은 스레드가 직접 풉니다.

A가 잠금을 먼저 얻었다면 A만 좌석 7의 빈자리 여부를 확인합니다. 이때 B도 같은 잠금을 얻으려 하면 A가 풀 때까지 임계 구역에 들어갈 수 없습니다.

A가 이름을 기록하고 잠금을 풉니다. B가 잠금을 얻은 뒤 읽은 좌석 7은 이미 차 있습니다. B는 실패로 처리하고 잠금을 풉니다. 성공한 A만큼이나 실패한 B가 잠금을 풀어 주는 것도 중요합니다.

만약 A와 B가 각자 별개의 뮤텍스를 만들어 사용하면 두 잠금을 동시에 얻을 수 있습니다. 같은 좌석을 보호하는 모든 경로에서 어떤 잠금을 쓸지 맞춰야 하는 이유입니다.
