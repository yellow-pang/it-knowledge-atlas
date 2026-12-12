---
{
  "id": "database-connection-pool",
  "name": "데이터베이스 연결 풀",
  "aliases": [
    "Connection Pool",
    "커넥션 풀",
    "DB 연결 재사용"
  ],
  "tags": [
    "node-postgres",
    "연결 반환",
    "대기열"
  ],
  "domains": [
    "database"
  ],
  "definition": "데이터베이스 연결 풀은 여러 요청이 사용할 연결을 정해진 수 안에서 만들고, 사용을 마친 연결을 돌려받아 다시 빌려주는 구성 요소입니다.",
  "summary": "연결을 다 빌려 간 상태에서는 짧은 조회도 차례를 기다립니다. 하나의 트랜잭션은 같은 연결에서 마치고, 성공하거나 실패한 뒤에는 빌린 연결을 돌려줘야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "transaction"
    },
    {
      "type": "related",
      "id": "queue"
    },
    {
      "type": "related",
      "id": "request-timeout"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "node-postgres · Pool",
      "url": "https://node-postgres.com/apis/pool",
      "checked": "2026-12-12",
      "scope": "연결이 모두 사용 중일 때의 대기열과 반환 동작"
    },
    {
      "title": "node-postgres · Transactions",
      "url": "https://node-postgres.com/features/transactions",
      "checked": "2026-12-12",
      "scope": "한 트랜잭션의 문장에서 같은 클라이언트를 사용해야 하는 이유"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "node-postgres 풀의 최대 연결은 2개이고 두 연결을 모두 빌려 간 상태입니다. 새 요청이 들어왔는데 하나의 쿼리가 끝났어도 그 연결은 아직 반환되지 않았습니다. 대기 제한 시간 전이라면 새 요청은 언제 진행할 수 있나요? 여러 문장으로 하나의 트랜잭션을 처리할 때는 어떻게 빌려야 하나요?",
    "answer": "사용 가능한 연결이 돌아올 때까지 기다립니다. 먼저 기다리던 요청이 없다면 한 연결이 반환될 때 빌릴 수 있습니다. 트랜잭션 전체에 같은 연결을 쓰고 커밋하거나 롤백한 뒤 반환합니다."
  }
}
---

학습 화면 세 곳에서 거의 동시에 읽기 요청이 왔습니다. node-postgres의 연결 풀에 연결 두 개만 허용했고, 첫 두 요청이 각각 하나씩 빌렸습니다. 세 번째 요청은 반납을 기다립니다.

첫 번째 요청이 조회를 끝내고도 연결을 쥔 채 긴 파일 변환을 한다면 세 번째는 계속 기다릴 수 있습니다. 변환에 연결이 더 필요 없다면 결과를 받은 시점에 돌려줄 수 있습니다.

복습 기록 한 건을 추가하고 다음 복습일을 함께 갱신할 때는 두 문장을 한 트랜잭션으로 묶습니다. BEGIN부터 COMMIT이나 ROLLBACK까지 같은 연결을 사용합니다. 문장마다 풀에 맡기면 서로 다른 연결을 받을 수 있습니다.

오류가 발생한 경로에서도 트랜잭션을 정리하고 연결을 반환합니다. 정상 응답일 때만 반환하면 시간이 갈수록 빌릴 수 있는 연결이 줄어듭니다. 풀이 가득 찼을 때는 연결 수를 늘리기 전에 빌린 채 기다리는 구간이 있는지 살펴봅니다.
