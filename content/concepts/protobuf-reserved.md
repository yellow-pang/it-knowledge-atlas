---
{
  "id": "protobuf-reserved",
  "name": "삭제한 필드 번호의 예약",
  "aliases": [
    "Protobuf reserved",
    "필드 번호 재사용",
    "스키마 진화"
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
  "definition": "프로토콜 버퍼의 reserved는 메시지에서 삭제한 번호나 이름을 이후 선언이 다시 쓰지 못하도록 남겨 두는 표시입니다.",
  "summary": "이전 버전이 만든 파일은 코드 배포가 끝나도 남습니다. 같은 번호를 새 의미로 쓰면 오래된 값이 새 항목에 들어가도 형식 검사에서는 문제를 발견하지 못할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "protobuf-field-number"
    },
    {
      "type": "related",
      "id": "protobuf-presence"
    },
    {
      "type": "related",
      "id": "software-configuration-management"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Protocol Buffers · Language Guide (proto3)",
      "url": "https://protobuf.dev/programming-guides/proto3/",
      "checked": "2026-12-12",
      "scope": "필드 번호 재사용 위험, 삭제한 필드의 번호와 이름 예약 방법"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 공식 문서와 공개 구현을 참고해 설명과 연습 문제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "8번은 탈퇴한 회원 수였습니다. 이제 같은 형식의 신규 회원 수가 필요합니다. 예전 파일도 계속 읽는다면 왜 이름만 바꿔 8번을 유지하면 곤란할까요?",
    "answer": "과거의 탈퇴 수가 신규 가입 수로 해석될 수 있습니다. 기존 필드를 제거한다면 8번을 예약하고 신규 회원 수에 새 번호를 줍니다. 옛 파일에서 신규 가입 수를 알아낼 수는 없습니다."
  }
}
---

예전 주문 파일은 6번 정수 필드에 사용한 쿠폰 수를 저장했습니다. 쿠폰 기능을 없앤 뒤 새 버전에서 같은 6번에 배송 상자 수를 넣기로 했습니다. 두 항목 모두 같은 방식으로 저장되는 정수입니다.

과거 파일에 6번 값 3이 남아 있으면 새 프로그램은 상자가 세 개라고 읽을 수 있습니다. 숫자 자체에는 문제가 없어서 오류 없이 잘못된 배송 통계가 만들어질 수 있습니다.

쿠폰 수를 삭제할 때 메시지 안에 reserved 6;을 남기고 상자 수에는 아직 쓰지 않은 번호를 부여합니다. 이후 누군가 6번을 다시 선언하면 컴파일 단계에서 충돌을 발견할 수 있습니다.

이름까지 다시 쓰지 않으려면 이름도 따로 예약합니다. 번호를 막는 일과 기존 파일의 내용을 새 규칙에 맞춰 변환하는 일은 별도 작업입니다.
