---
{
  "id": "ethernet-switch",
  "name": "스위치의 MAC 주소 학습",
  "aliases": [
    "Ethernet Switch",
    "MAC Address Table",
    "MAC 주소 테이블",
    "플러딩"
  ],
  "tags": [
    "이더넷",
    "스위칭",
    "포워딩",
    "VLAN"
  ],
  "domains": [
    "network"
  ],
  "definition": "이더넷 스위치는 들어온 프레임의 출발지 MAC 주소를 수신 포트와 짝지어 기억하고, 목적지 MAC 주소를 찾아 전달할 포트를 고릅니다.",
  "summary": "A가 보낸 첫 프레임을 보면 A가 어느 쪽에 있는지 알 수 있습니다. B의 위치를 모를 때는 여러 포트로 보내더라도, B가 답한 뒤에는 표를 보고 B 쪽으로만 보낼 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "ethernet-frame"
    },
    {
      "type": "related",
      "id": "dictionary"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Cisco IOS XE · Configure MAC",
      "url": "https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr2-fwd/cdp-lldp-mac-udld/cdp-lldp-mac-udld-configuration-guide/c-configure-mac.html",
      "checked": "2026-12-12",
      "scope": "MAC address learning과 forwarding의 출발지 학습, 알려진 목적지 전달, 미등록 목적지 플러딩과 항목 만료"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문제를 작성하고 원자료를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "통신이 가능한 포트 1·2·3이 같은 네트워크에 있고 스위치의 주소표는 비었습니다. A가 1번으로 B에게 보낸 뒤 B가 3번으로 A에게 답합니다. 각 프레임을 내보내는 포트와 마지막 주소표를 설명해 보세요.",
    "answer": "첫 프레임은 목적지 B를 모르므로 2·3번으로 나갑니다. 답장은 A를 이미 배웠으므로 1번으로만 나갑니다. 표에는 A와 1번, B와 3번이 각각 연결됩니다."
  }
}
---

스위치의 1번 포트에 노트북, 2번에 프린터, 3번에 데스크톱을 연결합니다. 세 포트가 모두 하나의 논리적 네트워크에 있고 다른 연결은 없습니다. 여기서 포트는 케이블을 연결하는 단자입니다.

처음에 주소표는 비어 있습니다. 노트북이 프린터로 보낸 프레임을 1번에서 받으면 스위치는 출발지인 노트북의 MAC 주소와 1번을 짝지어 기록합니다. 프린터의 주소가 목적지에 적혀 있어도 그것만으로 프린터가 어느 포트에 있는지는 알 수 없습니다.

이때는 들어온 1번을 제외한 2번과 3번으로 프레임을 복사해 보냅니다. 이 동작을 플러딩이라고 합니다. 프린터가 답하면 스위치는 이번에는 출발지인 프린터의 주소와 2번을 기록하고, 이미 위치를 아는 노트북 쪽 1번으로만 답장을 보냅니다.

그 뒤 노트북이 다시 보낼 때는 2번만 선택하면 됩니다. 다만 해당 장치가 한동안 프레임을 보내지 않아 주소표의 항목이 만료되면 스위치는 다시 위치를 배워야 합니다.
