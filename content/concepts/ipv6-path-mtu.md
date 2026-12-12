---
{
  "id": "ipv6-path-mtu",
  "name": "IPv6 경로 MTU 탐색",
  "aliases": [
    "Path MTU Discovery",
    "Packet Too Big"
  ],
  "tags": [
    "패킷 크기",
    "ICMPv6"
  ],
  "domains": [
    "network"
  ],
  "definition": "경로 MTU는 출발지부터 목적지까지 각 링크가 분할 없이 전달할 수 있는 IP 패킷 크기 한도 중 가장 작은 값입니다.",
  "summary": "IPv6 라우터는 너무 큰 패킷을 대신 쪼개지 않습니다. 출발지는 크기 초과 알림을 바탕으로 경로에 맞는 패킷 크기를 다시 정할 수 있습니다.",
  "relations": [
    {
      "id": "ip-address",
      "type": "prerequisite"
    },
    {
      "id": "routing-table",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 8200",
      "url": "https://www.rfc-editor.org/rfc/rfc8200.html",
      "scope": "4.5절과 5절의 출발지 단편화 및 패킷 크기",
      "checked": "2026-12-12"
    },
    {
      "title": "IETF · RFC 8201",
      "url": "https://www.rfc-editor.org/rfc/rfc8201.html",
      "scope": "3절의 경로 MTU 추정과 Packet Too Big 피드백",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "앞쪽 링크는 1500바이트, 마지막 링크는 1280바이트까지 허용합니다. IPv6 패킷을 1350바이트로 보내면 마지막 라우터가 나눠 줄까요?",
    "answer": "해당 라우터는 단편화하지 않습니다. 출발지가 경로 한도에 맞춰 패킷을 더 작게 만들거나 필요한 경우 출발지에서 나눠야 합니다."
  }
}
---

연구실 컴퓨터에서 서버까지 링크 세 개를 차례로 지나고 크기 한도가 각각 1500, 1400, 1500바이트라고 가정합니다. 출발지의 첫 링크만 보면 1450바이트 패킷을 보낼 수 있지만 두 번째 링크에서 한도를 넘습니다.

중간 IPv6 라우터는 전달할 수 없는 패킷을 버리고 ICMPv6의 Packet Too Big 메시지로 다음 링크의 한도를 알립니다. 출발지는 유효한 정보를 받아 경로 MTU 추정값을 1400바이트로 낮출 수 있습니다.

1400바이트에는 IPv6 헤더와 전송 계층 헤더도 들어갑니다. 앱의 본문을 그만큼 채우면 한도를 다시 넘길 수 있습니다. 목적지가 같아도 통신 경로가 바뀌면 예전에 구한 값이 계속 맞는다는 보장은 없습니다.
