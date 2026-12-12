---
{
  "id": "poll-events",
  "name": "poll의 관심 사건과 결과",
  "aliases": [
    "poll 함수",
    "pollfd"
  ],
  "tags": [
    "events",
    "revents"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "poll은 디스크립터마다 기다릴 사건을 배열에 지정하고 각 항목의 별도 필드로 발생한 사건을 확인하는 호출입니다.",
  "summary": "요청한 사건과 실제로 알려 온 사건을 구별합니다. 반환된 정수는 결과가 있는 항목의 수이므로 배열의 앞부분부터 그만큼이 준비됐다는 뜻은 아닙니다.",
  "relations": [
    {
      "id": "select-readiness",
      "type": "prerequisite"
    },
    {
      "id": "file-descriptor",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · poll(2)",
      "url": "https://man7.org/linux/man-pages/man2/poll.2.html",
      "scope": "pollfd의 events와 revents 역할과 준비된 항목 수 반환",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "배열의 세 번째 항목에 두 사건이 표시되고 나머지 항목은 모두 조용합니다. 반환값과 실제 확인할 필드는 무엇인가요?",
    "answer": "결과가 있는 항목은 하나이므로 1입니다. 세 번째 항목의 revents에서 어떤 사건이 함께 표시됐는지 확인합니다."
  }
}
---

채팅 서버가 네 연결을 배열 순서대로 관리합니다. 각 항목의 events에 읽을 자료가 생기면 알려 달라는 표시를 넣습니다. 맨 앞과 맨 끝 연결에만 읽을 자료가 왔다고 합시다.

다른 사건이 없으면 poll은 2를 반환합니다. 앞 두 항목만 살펴보면 마지막 연결을 놓칩니다. 각 항목의 revents를 확인해 실제 사건이 있는 위치를 찾아야 합니다.

연결에 문제가 생기거나 상대가 통신을 끝냈다는 표시가 함께 올 수도 있습니다. 한 항목에 사건이 두 종류 표시되어도 그 항목은 한 번만 셉니다. 처리할 때는 사건 표시를 따로 확인하고 읽은 결과에 맞춰 상태를 바꿉니다.
