---
{
  "id": "epoll-trigger",
  "name": "epoll의 수준 알림과 경계 알림",
  "aliases": [
    "epoll",
    "Level Triggered",
    "Edge Triggered"
  ],
  "tags": [
    "관심 목록",
    "준비 목록"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "리눅스의 epoll은 감시 대상을 등록해 두고 준비된 사건을 꺼내는 방식으로, 준비된 상태가 지속될 때와 상태가 바뀔 때의 알림 방식을 구별합니다.",
  "summary": "수준 알림에서는 읽을 데이터가 남아 있으면 다시 준비됐다고 알릴 수 있습니다. 경계 알림에서는 이미 받은 알림을 바탕으로 남은 데이터까지 처리할 계획이 필요합니다.",
  "relations": [
    {
      "id": "poll-events",
      "type": "prerequisite"
    },
    {
      "id": "unix-pipe",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · epoll(7)",
      "url": "https://man7.org/linux/man-pages/man7/epoll.7.html",
      "scope": "관심 목록과 준비 목록 및 EPOLLET에서 일부만 읽을 때의 대기 문제",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "읽기 가능 알림 뒤 절반만 읽었습니다. 경계 알림 방식에서 새 데이터가 오지 않는다면 다음 알림만 기다려도 될까요?",
    "answer": "남은 절반만으로 새 알림이 생긴다는 보장이 없습니다. 당장 읽을 수 있는 자료를 마저 처리하거나 남은 작업을 따로 예약합니다."
  }
}
---

파이프에 800바이트가 한 번에 들어왔습니다. 읽기 가능 알림을 받은 작업이 300바이트만 읽고 또 알림을 기다립니다. 작성자는 쓰기 단자를 열어 둔 채 당분간 아무것도 보내지 않습니다.

기본 수준 알림에서는 여전히 500바이트가 있으므로 다시 읽을 기회가 옵니다. 경계 알림을 골랐다면 변화가 없어 남은 데이터가 있는데도 다음 알림을 기다릴 수 있습니다.

그래서 경계 알림에서는 보통 기다리지 않는 방식으로 읽고, 당장 더 읽을 것이 없다는 결과가 나올 때까지 처리합니다. 한 연결이 작업 시간을 독점하지 않게 나눠 읽는다면 중간에 멈춘 대상을 따로 기억해 이어서 처리해야 합니다.
