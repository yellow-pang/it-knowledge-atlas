---
{
  "id": "ethernet-frame",
  "name": "이더넷 프레임과 MAC 주소",
  "aliases": [
    "Ethernet Frame",
    "MAC Address",
    "이더넷프레임",
    "맥 주소"
  ],
  "tags": [
    "링크 계층",
    "네트워크 인터페이스",
    "프레임 검사"
  ],
  "domains": [
    "network"
  ],
  "definition": "이더넷 프레임은 한 이더넷 구간에서 데이터를 전달하는 단위입니다. 앞부분에 보내는 쪽과 받는 쪽 인터페이스를 나타내는 MAC 주소가 들어갑니다.",
  "summary": "멀리 있는 서버에 보낼 IP 패킷도 첫 구간에서는 라우터에 전달할 수 있습니다. 이때 프레임에는 라우터 쪽 주소가, 안에 든 패킷에는 서버 주소가 적힙니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "ip-address"
    },
    {
      "type": "related",
      "id": "routing-table"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Cisco · What is Ethernet?",
      "url": "https://www.cisco.com/site/us/en/learn/topics/networking/what-is-ethernet.html",
      "checked": "2026-12-12",
      "scope": "What are Ethernet frames?의 출발지·목적지 MAC 주소, EtherType과 프레임 검사값"
    },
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
    "question": "PC가 다른 네트워크의 서버로 IP 패킷을 보냅니다. 첫 구간은 이더넷이고, PC의 경로표가 라우터 R을 다음 전달 대상으로 골랐습니다. 첫 프레임의 목적지 MAC 주소와 그 안의 목적지 IP 주소는 각각 누구의 것인가요?",
    "answer": "목적지 MAC 주소는 PC와 같은 이더넷에 연결된 R의 인터페이스 주소입니다. 패킷의 목적지 IP 주소는 최종 서버의 주소입니다."
  }
}
---

도서관 PC가 다른 건물에 있는 도서 검색 서버로 요청을 보냅니다. PC와 서버 사이에는 서로 다른 네트워크를 이어 주는 라우터가 있습니다.

PC는 서버의 IP 주소를 목적지로 적은 패킷을 만듭니다. 그러고 나서 같은 이더넷 구간에서 이 패킷을 넘겨받을 장치를 찾습니다. 여기서는 라우터가 그 역할을 합니다.

PC는 패킷을 이더넷 프레임에 담습니다. 출발지에는 PC의 통신 장치인 네트워크 인터페이스의 MAC 주소를, 목적지에는 PC와 연결된 쪽 라우터 인터페이스의 MAC 주소를 적습니다. MAC 주소는 이 구간에서 누가 프레임을 받을지 구별하는 데 쓰입니다.

라우터는 받은 프레임에서 패킷을 꺼내 다음 구간으로 보냅니다. 다음 구간도 이더넷이라면 그 구간에 맞춰 새 프레임을 만듭니다. 반면 같은 구간에 직접 연결된 프린터로 보낼 때는 프린터 자체의 MAC 주소를 목적지로 쓸 수 있습니다.
