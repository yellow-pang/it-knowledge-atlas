---
{
  "id": "transactional-outbox",
  "name": "트랜잭셔널 아웃박스",
  "aliases": [
    "Transactional Outbox",
    "아웃박스 패턴",
    "트랜잭션 아웃박스"
  ],
  "tags": [
    "이중 쓰기",
    "메시지 발행",
    "원자성",
    "이벤트 중복"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "트랜잭셔널 아웃박스는 업무 데이터와 나중에 보낼 메시지를 같은 데이터베이스 트랜잭션으로 저장하고 별도의 작업이 메시지를 전달하는 방식입니다.",
  "summary": "신청은 저장됐지만 알림 요청을 보내기 전에 서버가 멈출 수 있습니다. 신청을 저장할 때 발송할 항목도 함께 기록해 두면 서버가 돌아온 뒤 남은 일을 찾을 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "transaction"
    },
    {
      "type": "prerequisite",
      "id": "message-queue"
    },
    {
      "type": "related",
      "id": "publish-subscribe"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "AWS Prescriptive Guidance · Transactional outbox pattern",
      "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html",
      "checked": "2026-12-12",
      "scope": "Using an outbox table with a relational database의 같은 트랜잭션 기록, 별도 발행 및 Duplicate messages의 중복 처리 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "등록 정보와 발행할 메시지를 같은 트랜잭션으로 확정했습니다. 발행 직전에 서버가 멈춘 경우와 발행 성공 직후 발행 완료를 DB에 표시하기 전에 멈춘 경우를 비교하세요. 재시작한 뒤 어떤 차이가 있고 수신자는 무엇을 대비해야 할까요?",
    "answer": "두 경우 모두 미완료 항목이 남아 다시 보낼 수 있습니다. 첫 경우에는 못 보낸 메시지를 전달하고 둘째 경우에는 이미 보낸 메시지가 중복될 수 있습니다. 수신자는 메시지 ID 등으로 같은 효과가 반복되지 않게 처리해야 합니다."
  }
}
---

수강 신청을 받는 서비스는 데이터베이스(DB)에 신청을 저장하고 메시지 큐에 확인증 발급을 요청합니다. 두 곳에 따로 기록하는 일을 이중 쓰기라고 합니다.

DB에 먼저 저장한 직후 서버가 멈추면 신청은 있는데 확인증이 오지 않습니다. 순서를 바꾸어 큐에 먼저 넣고 DB 저장에 실패하면 없는 신청의 확인증을 만들 수도 있습니다.

같은 DB에 보낼 메시지를 담는 표인 아웃박스를 둡니다. 신청 한 행과 확인증 발급 요청 한 행을 하나의 트랜잭션에 넣습니다. 두 행은 함께 확정되거나 함께 취소됩니다.

별도 전달 작업은 확정된 미발송 행을 읽어 큐에 보내고 발송 완료를 표시합니다. 신청 서버가 잠깐 멈춰도 DB가 보전되어 있으면 재개한 뒤 무엇을 보내야 하는지 찾을 수 있습니다.

전달 작업이 큐에 성공적으로 보낸 직후 멈추면 완료 표시가 남지 않아 같은 메시지를 다시 보낼 수 있습니다. 확인증을 만들 때 신청 번호별로 한 장만 허용하는 제약을 두는 등 수신 쪽에서도 중복을 처리해야 합니다.
