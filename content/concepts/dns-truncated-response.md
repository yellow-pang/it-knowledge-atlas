---
{
  "id": "dns-truncated-response",
  "name": "DNS 응답의 잘림 표시",
  "aliases": [
    "TC 비트",
    "DNS Truncation"
  ],
  "tags": [
    "TCP 재질의",
    "응답 크기"
  ],
  "domains": [
    "network"
  ],
  "definition": "DNS 헤더의 TC 비트는 메시지가 전송에 허용된 크기를 넘어서 잘렸음을 수신자에게 알립니다.",
  "summary": "잘린 응답에 주소가 일부 보이더라도 필요한 집합이 온전한지 판단하기 어렵습니다. 리졸버는 TCP로 다시 물어 더 큰 응답을 받을 수 있습니다.",
  "relations": [
    {
      "id": "dns-edns-payload",
      "type": "prerequisite"
    },
    {
      "id": "tcp",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 1035",
      "url": "https://www.rfc-editor.org/rfc/rfc1035.html",
      "scope": "4.1.1절의 TC 플래그",
      "checked": "2026-12-12"
    },
    {
      "title": "IETF · RFC 7766",
      "url": "https://www.rfc-editor.org/rfc/rfc7766.html",
      "scope": "4절의 UDP 제한과 TCP 재질의, 6절의 전송 선택",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "주소가 하나 보이고 TC가 설정돼 있습니다. 이 이름에는 서버가 딱 한 대라는 결론을 내려도 될까요?",
    "answer": "전체 응답이 확인되지 않았습니다. TCP 등으로 온전한 응답을 받은 다음 주소 레코드의 수를 확인해야 합니다."
  }
}
---

지점별 서버 주소를 여러 개 가진 이름을 조회했습니다. UDP로 받은 메시지가 정상적으로 도착하고 앞부분에 주소 몇 개도 읽히지만 헤더에서 TC 비트가 켜져 있습니다.

이 경우 전송 도중에 뒷부분만 유실됐다고 해석하면 안 됩니다. 응답을 만든 쪽에서 메시지 크기 제한 때문에 잘랐다고 알려 준 것입니다. 리졸버는 같은 질문을 TCP로 보내 완전한 답을 구할 수 있습니다.

어떤 환경에서 작은 DNS 조회는 통과하는데 큰 응답에서만 계속 실패한다면 잘림 표시 뒤의 TCP 통신도 확인합니다. 모든 이름 조회가 반드시 UDP로 시작해야 하는 것은 아니며 처음부터 TCP를 선택할 수도 있습니다.
