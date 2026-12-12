---
{
  "id": "protobuf-presence",
  "name": "프로토콜 버퍼에서 값의 존재 확인",
  "aliases": [
    "Field Presence",
    "proto3 optional",
    "명시적 존재 추적"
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
  "definition": "필드 존재 추적은 어떤 항목을 지정하지 않은 경우와 그 항목에 기본값을 직접 지정한 경우를 구별하는 기능입니다.",
  "summary": "숫자가 0으로 보인다는 사실만으로 사용자가 0을 입력했다고 말하기 어렵습니다. 덮어쓰기 여부가 중요하면 값과 함께 그 필드가 설정됐는지도 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "protobuf-field-number"
    },
    {
      "type": "compare",
      "id": "optional-nullable"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Protocol Buffers · Field Presence",
      "url": "https://protobuf.dev/programming-guides/field_presence/",
      "checked": "2026-12-12",
      "scope": "proto3 단일 기본형에서 암시적·명시적 존재 추적과 기본값 직렬화"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 공식 문서와 공개 구현을 참고해 설명과 연습 문제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "재고 보정 메시지에 수량을 보내지 않으면 기존 수량을 유지하고 0을 보내면 품절로 바꿉니다. proto3의 단일 정수 필드를 어떻게 선언하고 수신 쪽은 무엇을 먼저 확인할까요?",
    "answer": "양쪽에서 optional을 붙여 수량의 존재를 추적합니다. 수신 측은 필드가 설정됐는지 먼저 확인합니다. 설정됐다면 0도 반영하고 빠졌다면 기존 수량을 유지합니다."
  },
  "comparisonTable": {
    "caption": "proto3 단일 정수 필드의 이진 왕복",
    "columns": [
      "선언",
      "미지정",
      "0을 지정"
    ],
    "rows": [
      [
        "int32",
        "읽은 값 0",
        "읽은 값 0, 미지정과 구별 불가"
      ],
      [
        "optional int32",
        "존재하지 않음",
        "존재하며 값은 0"
      ]
    ]
  }
}
---

알림을 수업 시작 15분 전에 보내고 있습니다. 사용자가 0을 보내면 시작 시각에 맞춰 보내고, 설정을 보내지 않으면 15분을 유지하고 싶습니다.

proto3에서 단일 int32 필드 minutes를 별도 표시 없이 선언합니다. 이때 값을 지정하지 않은 메시지와 0을 지정한 메시지는 보통의 이진 직렬화에서 모두 이 항목을 생략합니다. 다시 읽으면 양쪽에서 0이 보입니다.

이번에는 보내고 받는 쪽 모두 optional int32로 선언합니다. 0을 명시하면 그 사실도 전송됩니다. 수신 쪽은 값이 있는지 먼저 확인하고, 있는 경우에만 알림 시간을 바꿀 수 있습니다.

기존 파일에서 이미 빠진 정보는 선언만 바꿔도 되살아나지 않습니다. 기본값에 업무상 의미가 있으면 처음 설계할 때 확인할 조건입니다.
