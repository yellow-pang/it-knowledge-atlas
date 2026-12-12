---
{
  "id": "stream-backpressure",
  "name": "스트림 배압과 쓰기 속도",
  "aliases": [
    "Backpressure",
    "역압",
    "drain 이벤트"
  ],
  "tags": [
    "Star 실습",
    "스타 실습",
    "nodejs/node",
    "Node.js"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "배압은 데이터를 받는 쪽이 처리할 수 있는 속도에 맞춰 보내는 쪽이 다음 데이터의 공급을 늦추는 방식입니다.",
  "summary": "쓰기 요청을 받았다는 사실과 다음 요청도 즉시 받을 여유가 있다는 사실은 다릅니다. 정상적으로 열려 있는 Node.js 쓰기 스트림에서 write의 반환값으로 다음 조각을 보낼 때를 판단합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "stream-decoding"
    },
    {
      "type": "related",
      "id": "tcp-flow-control"
    },
    {
      "type": "related",
      "id": "queue"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Node.js · Stream",
      "url": "https://nodejs.org/api/stream.html",
      "checked": "2026-12-12",
      "scope": "Writable.write의 반환값과 drain 이벤트, 버퍼의 highWaterMark 기준"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 공식 문서와 공개 구현을 참고해 설명과 연습 문제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "매초 50개를 만들고 30개를 처리합니다. 처음에 대기가 없고 그대로 4초간 흘려보내면 몇 개가 밀릴까요? 정상 스트림에서 12번째 조각을 쓸 때 false를 받았다면 이후 어느 조각부터 재개하나요?",
    "answer": "초당 20개씩 4초 동안 80개가 밀립니다. 12번째 조각은 맡겼으므로 drain 이벤트가 온 뒤 13번째부터 보냅니다."
  }
}
---

파일을 읽어 한 번에 한 줄씩 다른 장치로 보냅니다. 읽는 쪽이 초당 100줄을 만들고 장치가 초당 60줄을 처리합니다. 속도가 일정하고 전송을 멈추지 않으면 5초 뒤에는 200줄이 밀립니다.

Node.js의 쓰기 스트림은 당장 처리할 수 없는 데이터를 버퍼에 보관할 수 있습니다. 버퍼에 쌓인 양이 정해 둔 기준에 도달하면 write가 false를 돌려줄 수 있습니다. 이 기준은 메모리 사용량의 절대 상한은 아닙니다.

오류가 없는 상황에서 17번째 줄을 보낼 때 false를 받았다면 그 줄은 이미 맡긴 상태입니다. 다음 줄을 잠시 보류하고 drain 이벤트가 오면 18번째 줄부터 이어서 보냅니다.

같은 줄을 다시 쓰면 중복이 생길 수 있습니다. 반대로 신호를 무시하고 계속 쓰면 처리 대기 중인 데이터가 메모리에 쌓입니다.
