---
{
  "id": "publish-subscribe",
  "name": "발행·구독 패턴",
  "aliases": [
    "Publish-Subscribe",
    "Publisher-Subscriber",
    "Pub/Sub",
    "PubSub",
    "발행 구독"
  ],
  "tags": [
    "메시지 브로커",
    "토픽",
    "이벤트",
    "구독자"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "발행·구독은 보내는 쪽이 어떤 일이 일어났는지 알리면 그 주제를 구독한 여러 쪽이 각자 메시지를 받아 처리하는 방식입니다.",
  "summary": "새 강의가 공개되면 검색 목록도 고치고 수강생에게도 알려야 합니다. 두 기능이 각각 공개 소식을 구독하면 게시 서비스가 두 기능을 일일이 호출하지 않아도 됩니다.",
  "relations": [
    {
      "type": "compare",
      "id": "message-queue"
    },
    {
      "type": "related",
      "id": "coupling-and-cohesion"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Microsoft Azure Architecture Center · Publisher-Subscriber pattern",
      "url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/publisher-subscriber",
      "checked": "2026-12-12",
      "scope": "Solution과 Subsets of messages의 구독별 전달, 주제 선택과 중간 전달자 역할"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "도서 등록 한 건마다 검색 색인과 신간 알림을 모두 처리해야 합니다. 두 기능이 같은 작업 큐에서 한 건을 서로 먼저 가져가려 하면 어떤 일이 생기나요? 발행·구독으로 바꿀 때 구독을 어떻게 나눌까요?",
    "answer": "한 기능이 가져가 처리하면 다른 기능은 그 건을 받지 못할 수 있습니다. 도서 등록 주제에 검색용 구독과 알림용 구독을 따로 만들어 같은 등록 소식이 양쪽 모두에 전달되게 합니다."
  }
}
---

강의를 공개할 때마다 새 강의를 검색 결과에 넣고 수강생에게 알림도 보내려 합니다. 검색과 알림은 어느 한쪽만 성공해서는 부족합니다.

게시 서비스는 ‘강의 공개’라는 주제에 강의 번호와 공개 시각을 담은 메시지를 한 번 발행합니다. 중간 전달자인 메시지 브로커는 이 주제를 구독한 곳을 찾아 메시지를 나누어 보냅니다.

검색용 구독을 통해서는 검색 서비스가 색인을 갱신하고, 알림용 구독을 통해서는 알림 서비스가 안내를 보냅니다. 나중에 공개 강의 수를 집계하려면 집계용 구독을 새로 추가할 수 있습니다.

같은 작업 큐에 검색 작업자와 알림 작업자를 함께 두어 누가 먼저 한 건을 가져갈지 경쟁시키면 두 기능이 모두 소식을 받도록 보장할 수 없습니다. 반면 알림 한 건을 처리할 작업자가 세 명이라면 알림용 구독 안에서 그 세 명이 일을 나누는 편이 어울립니다.

구독을 따로 두면 검색이 끝난 순간에 알림도 끝났다고 단정할 수 없습니다. 두 기능이 모두 완료됐는지 알아야 한다면 각 기능의 처리 결과를 따로 확인합니다.
