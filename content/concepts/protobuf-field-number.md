---
{
  "id": "protobuf-field-number",
  "name": "프로토콜 버퍼의 필드 번호",
  "aliases": [
    "Protocol Buffers",
    "Protobuf Field Number",
    "필드 태그"
  ],
  "tags": [
    "Star 실습",
    "스타 실습",
    "protocolbuffers/protobuf",
    "Protobuf"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "프로토콜 버퍼는 구조가 정해진 데이터를 이진 형식으로 주고받는 방식이며, 메시지 안의 각 항목은 고유한 필드 번호로 구별합니다.",
  "summary": "데이터를 보내는 쪽과 읽는 쪽의 코드에서 변수 이름이 달라도 같은 번호와 호환되는 자료형을 쓰면 같은 항목을 읽을 수 있습니다. 이름 대신 무엇이 바이트에 들어가는지 살펴봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "bit-byte"
    },
    {
      "type": "related",
      "id": "http-message"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Protocol Buffers · Encoding",
      "url": "https://protobuf.dev/programming-guides/encoding/",
      "checked": "2026-12-12",
      "scope": "이진 레코드를 구성하는 필드 번호, 와이어 유형과 값"
    },
    {
      "title": "Protocol Buffers · Language Guide (proto3)",
      "url": "https://protobuf.dev/programming-guides/proto3/",
      "checked": "2026-12-12",
      "scope": "메시지 안에서 필드 번호가 식별하는 대상과 번호 유지 원칙"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 공식 문서와 공개 구현을 참고해 설명과 연습 문제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "기존 파일에 정수 4번 필드로 좌석 수 12를 저장했습니다. 새 설계에서 이름만 seats에서 count로 바꾼 경우와 번호까지 5로 바꾼 경우를 비교하세요.",
    "answer": "이름만 바꾸면 같은 정수 4번 필드에서 12를 읽습니다. 번호를 5로 바꾸면 예전 4번에 있던 값이 새 5번으로 자동 이동하지 않습니다."
  }
}
---

저장 장치에 한 사람의 이름과 회원 번호를 기록합니다. 메시지 설계도에 name은 문자열인 1번 필드, id는 정수인 2번 필드로 정합니다. 회원 번호가 73이라면 2는 항목의 번호이고 73은 담을 값입니다.

이진 메시지에는 id라는 철자가 그대로 들어가지 않습니다. 값 앞에는 필드 번호와 값을 어떤 방식으로 저장했는지 알려 주는 부호가 붙습니다. 읽는 쪽은 이 번호를 자기 설계도에서 찾습니다.

새 프로그램에서 2번의 이름만 member_id로 고치고 자료형과 의미를 유지했다고 합시다. 예전 프로그램이 보낸 이진 메시지를 읽으면 member_id에서 73을 얻습니다.

반면 소스 코드에서 예전 이름으로 접근하는 부분은 고쳐야 합니다. JSON처럼 필드 이름을 쓰는 형식에도 같은 결론을 적용할 수는 없습니다.
