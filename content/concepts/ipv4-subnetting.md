---
{
  "id": "ipv4-subnetting",
  "name": "IPv4 서브넷과 호스트 수",
  "aliases": [
    "Subnetting",
    "서브네팅",
    "서브넷팅"
  ],
  "tags": [
    "네트워크 주소",
    "브로드캐스트 주소",
    "호스트 주소"
  ],
  "domains": [
    "network"
  ],
  "definition": "서브네팅은 하나의 IP 주소 블록을 더 긴 공통 접두사를 갖는 작은 네트워크로 나누는 일입니다. 일반적인 IPv4 LAN에서는 각 블록의 양 끝 주소를 장치에 배정하지 않습니다.",
  "summary": "주소 256개를 네 구간으로 나누면 한 구간에 64개가 들어갑니다. 네트워크 자체와 전체 장치를 가리키는 주소 두 개를 빼면 기기에 쓸 수 있는 주소는 구간마다 62개입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "ip-prefix"
    },
    {
      "type": "related",
      "id": "routing-table"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Cisco · Configure IP Addresses and Unique Subnets for New Users",
      "url": "https://www.cisco.com/c/en/us/support/docs/ip/routing-information-protocol-rip/13788-3.html",
      "checked": "2026-12-12",
      "scope": "Subnetting과 VLSM Example의 접두사별 호스트 주소 범위, 크기가 다른 서브넷의 배치"
    },
    {
      "title": "RFC 3021 · Using 31-Bit Prefixes on IPv4 Point-to-Point Links",
      "url": "https://www.rfc-editor.org/rfc/rfc3021.html",
      "checked": "2026-12-12",
      "scope": "2.1의 점대점 링크용 /31 주소 해석이 일반적인 LAN 계산과 다른 이유"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문제를 작성하고 원자료를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "일반적인 이더넷 LAN에서 192.0.2.64/26을 씁니다. 네트워크 주소와 브로드캐스트 주소를 제외한 범위를 말해 보세요. 라우터가 한 주소를 쓰고 다른 예약이 없다면 노트북 62대가 한 주소씩 쓸 수 있을까요?",
    "answer": "64개 주소 중 .64와 .127을 제외해 .65부터 .126까지 62개입니다. 라우터가 하나를 쓰면 61개가 남으므로 노트북 62대에는 하나 부족합니다."
  }
}
---

교육장 네 곳이 192.0.2.0/24 한 블록을 똑같이 나눠 씁니다. 주소의 앞 24비트는 이미 고정되어 있고 뒤쪽 8비트는 바꿀 수 있습니다. 이 중 두 비트를 더 고정하면 네 가지 조합이 생깁니다.

각 교육장은 /26 블록 하나를 씁니다. 기기를 구분할 비트가 6개이므로 주소는 2의 6제곱인 64개입니다. 마지막 숫자가 0, 64, 128, 192일 때 각각 새 블록이 시작합니다.

세 번째 교육장의 주소는 128부터 191까지입니다. 128은 해당 네트워크를 가리키고, 191은 그 구간 전체로 보내는 브로드캐스트 주소입니다. 따라서 기기에는 129부터 190까지 62개를 배정할 수 있습니다.

라우터도 이 교육장에 연결된 인터페이스에 주소 하나를 쓴다면 나머지 장치의 몫은 61개입니다. 한편 두 장치만 잇는 특수한 점대점 링크에서 /31을 쓸 때는 두 주소를 모두 사용할 수 있으므로 일괄적으로 두 개를 빼면 안 됩니다.
