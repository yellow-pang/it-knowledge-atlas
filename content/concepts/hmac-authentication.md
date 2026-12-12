---
{
  "id": "hmac-authentication",
  "name": "해시 기반 메시지 인증 코드",
  "aliases": [
    "HMAC",
    "Hash-based Message Authentication Code"
  ],
  "tags": [
    "공유 비밀",
    "메시지 무결성"
  ],
  "domains": [
    "security"
  ],
  "definition": "HMAC은 공유한 비밀 키와 메시지를 이용해 인증 값을 만들고 받은 쪽이 같은 키로 검증할 수 있도록 하는 방법입니다.",
  "summary": "메시지가 바뀌지 않았는지와 같은 비밀 키를 아는 쪽이 만든 값인지를 함께 확인할 수 있습니다. 메시지 내용 자체는 가려지지 않습니다.",
  "relations": [
    {
      "id": "cryptographic-hash",
      "type": "prerequisite"
    },
    {
      "id": "data-integrity",
      "type": "related"
    },
    {
      "id": "digital-signature",
      "type": "compare"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 2104",
      "url": "https://www.rfc-editor.org/rfc/rfc2104.html",
      "scope": "1절과 2절의 공유 비밀 키와 암호학적 해시를 이용한 메시지 인증 및 검증",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "센서 자료의 인증 값은 맞지만 측정값이 화면에 그대로 보입니다. HMAC이 실패한 걸까요?",
    "answer": "인증 결과와 내용의 공개 여부는 별개입니다. HMAC은 메시지를 암호화하지 않으므로 내용을 숨기려면 별도의 기밀성 보호가 필요합니다."
  }
}
---

물류 시스템에서 배송 완료 자료를 정산 시스템에 전달합니다. 자료에 주문 번호와 처리 금액이 들어 있습니다. 두 시스템이 공유한 키로 이 자료의 인증 값을 만들어 함께 전달하면 수신자는 받은 내용과 인증 값이 맞는지 확인할 수 있습니다.

중간에 금액 한 자리만 바뀌어도 원래 인증 값과 맞지 않게 됩니다. 다만 두 시스템이 적용한 문자 인코딩이나 필드 순서가 다르면 사람이 보기에 같은 자료도 바이트가 달라져 검증에 실패할 수 있습니다.

공유 키를 가진 수신자도 인증 값을 만들 수 있습니다. 따라서 제삼자에게 어느 한쪽만 해당 메시지를 만들었다고 입증하는 용도에는 맞지 않습니다. 금액이 다른 사람에게 읽히지 않아야 한다면 기밀성을 위한 보호도 필요합니다.
