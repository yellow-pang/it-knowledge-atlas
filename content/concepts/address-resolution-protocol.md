---
{
  "id": "address-resolution-protocol",
  "name": "ARP와 다음 홉의 주소",
  "aliases": [
    "ARP",
    "Address Resolution Protocol",
    "주소 결정 프로토콜",
    "주소 해석 프로토콜"
  ],
  "tags": [
    "IPv4",
    "MAC 주소",
    "브로드캐스트",
    "다음 홉"
  ],
  "domains": [
    "network"
  ],
  "definition": "ARP는 같은 이더넷 구간에서 다음에 패킷을 받을 장치의 IPv4 주소를 알고 있을 때 그 주소에 대응하는 MAC 주소를 알아내는 프로토콜입니다.",
  "summary": "경로표가 먼저 다음 전달 대상을 정합니다. ARP는 그 대상의 주소를 물으므로 먼 서버로 가는 길에서는 가까운 라우터가 답합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "ethernet-frame"
    },
    {
      "type": "prerequisite",
      "id": "routing-table"
    },
    {
      "type": "compare",
      "id": "dns"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "RFC 826 · An Ethernet Address Resolution Protocol",
      "url": "https://www.rfc-editor.org/rfc/rfc826.html",
      "checked": "2026-12-12",
      "scope": "Packet Generation과 Packet Reception의 다음 홉 주소 선택, 표 조회와 브로드캐스트 요청·응답"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문제를 작성하고 원자료를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "PC가 직접 연결된 프린터 P와 라우터 G를 거쳐야 하는 서버 S로 차례로 보냅니다. 필요한 IPv4 주소는 모두 알고 있고 ARP 표는 비어 있습니다. 두 번의 ARP 요청에서 누구의 IPv4 주소에 해당하는 MAC 주소를 각각 묻나요?",
    "answer": "프린터에는 직접 보내므로 P의 주소를 묻습니다. 서버로 가는 패킷은 먼저 G에게 넘기므로 두 번째로 G의 주소를 묻습니다. S의 MAC 주소는 이 구간에서 필요하지 않습니다."
  }
}
---

노트북이 같은 사무실 프린터의 IPv4 주소를 알고 있습니다. 프레임을 보내려면 프린터의 MAC 주소도 필요한데, 두 주소의 대응 관계를 잠시 기억하는 ARP 표에 이 프린터가 없습니다.

노트북은 찾는 IPv4 주소를 적어 같은 네트워크 안의 장치들이 받을 수 있게 요청을 보냅니다. 이를 브로드캐스트라고 합니다. 일반적인 경우 그 주소를 가진 프린터가 자신의 MAC 주소를 알려 줍니다.

노트북은 받은 대응 관계를 표에 기록합니다. 다음 인쇄 때도 이 정보가 유효하면 다시 묻지 않고 프레임을 만들 수 있습니다.

외부 인쇄 서비스로 보낼 때는 먼저 경로표를 봅니다. 첫 전달 대상인 다음 홉이 사무실 라우터라면, ARP로 알아낼 주소도 그 라우터의 것입니다. 외부 서비스의 이름으로 IP 주소를 알아내는 DNS 조회와는 묻는 내용이 다릅니다.
