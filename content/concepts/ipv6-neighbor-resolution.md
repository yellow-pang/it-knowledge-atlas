---
{
  "id": "ipv6-neighbor-resolution",
  "name": "IPv6 이웃 주소 결정",
  "aliases": [
    "Neighbor Solicitation",
    "Neighbor Advertisement"
  ],
  "tags": [
    "이웃 탐색",
    "링크 계층 주소"
  ],
  "domains": [
    "network"
  ],
  "definition": "IPv6 이웃 주소 결정은 같은 링크에서 다음으로 패킷을 건넬 장치의 IPv6 주소에 대응하는 링크 계층 주소를 알아내는 절차입니다.",
  "summary": "이더넷에서는 프레임에 다음 장치의 MAC 주소가 필요합니다. 외부 서버로 향할 때는 먼저 경로에 지정된 라우터의 주소를 확인합니다.",
  "relations": [
    {
      "id": "ipv6-link-local",
      "type": "prerequisite"
    },
    {
      "id": "address-resolution-protocol",
      "type": "compare"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 4861",
      "url": "https://www.rfc-editor.org/rfc/rfc4861.html",
      "scope": "7.2절의 주소 결정 과정과 이웃 요청 및 광고 메시지, 5.2절의 다음 홉 선택",
      "checked": "2026-12-12"
    },
    {
      "title": "RFC 826 · An Ethernet Address Resolution Protocol",
      "url": "https://www.rfc-editor.org/rfc/rfc826.html",
      "scope": "이더넷 주소를 알아내는 ARP 요청의 브로드캐스트",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "옆자리 기기의 주소를 알고 있고 캐시에 최신 링크 계층 정보도 있습니다. 매 프레임을 보내기 전에 NS가 필요한가요?",
    "answer": "캐시에 사용 가능한 대응 정보가 있다면 재사용할 수 있습니다. 이후 도달 가능성 확인이나 정보 갱신이 필요해질 수 있습니다."
  }
}
---

사무실 컴퓨터가 같은 이더넷에 있는 프린터로 문서를 보냅니다. 프린터의 IPv6 주소는 알지만 이웃 캐시에서 MAC 주소를 찾지 못했습니다. 이때 컴퓨터는 해당 주소를 대상으로 이웃 요청인 NS를 보냅니다.

이더넷에서 IPv4 주소에 대응하는 MAC 주소를 찾는 일반적인 ARP 요청은 브로드캐스트로 보냅니다. IPv6에서는 대상 IPv6 주소에서 정해지는 멀티캐스트 주소로 NS를 보냅니다. 프린터가 이웃 광고인 NA에 자기 링크 계층 주소를 담아 답하면 컴퓨터는 캐시를 갱신하고 프레임을 만들 수 있습니다.

다른 도시의 인쇄 서버로 보내는 경우 목적지 IPv6 주소는 그 서버의 것입니다. 하지만 첫 프레임을 받을 장치는 같은 링크에 있는 라우터입니다. 이때 찾아야 하는 MAC 주소도 그 라우터의 것입니다.
