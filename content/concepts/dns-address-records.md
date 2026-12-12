---
{
  "id": "dns-address-records",
  "name": "DNS 주소 레코드",
  "aliases": [
    "A 레코드",
    "AAAA 레코드"
  ],
  "tags": [
    "IPv4 주소",
    "IPv6 주소"
  ],
  "domains": [
    "network"
  ],
  "definition": "DNS의 인터넷 클래스에서 A 레코드는 IPv4 주소 하나를, AAAA 레코드는 IPv6 주소 하나를 담습니다.",
  "summary": "같은 이름에 두 종류를 함께 둘 수 있고 한 종류에서도 여러 주소를 받을 수 있습니다. 한 유형의 답만 보고 다른 주소의 존재 여부를 판단하기는 어렵습니다.",
  "relations": [
    {
      "id": "dns",
      "type": "prerequisite"
    },
    {
      "id": "ip-address",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 1035",
      "url": "https://www.rfc-editor.org/rfc/rfc1035.html",
      "scope": "3.4.1절의 인터넷 클래스 A 레코드 데이터",
      "checked": "2026-12-12"
    },
    {
      "title": "IETF · RFC 3596",
      "url": "https://www.rfc-editor.org/rfc/rfc3596.html",
      "scope": "2절의 AAAA 데이터 길이와 질의 유형",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "스마트 TV에서 특정 사이트의 A 레코드만 찾았습니다. 서버가 IPv6 주소를 제공하지 않는다고 기록해도 될까요?",
    "answer": "AAAA 조회 결과가 필요합니다. A 레코드만 요청했다면 IPv6 주소는 조회 대상에 포함되지 않았습니다."
  }
}
---

소식지 서버를 옮기는 동안 news.example에 기존 IPv4 주소 192.0.2.8과 새 IPv6 주소 2001:db8::8을 함께 등록했습니다. 두 주소가 포함하는 숫자의 길이가 달라 저장하는 레코드 유형도 다릅니다.

A를 질문하면 32비트 IPv4 주소를, AAAA를 질문하면 128비트 IPv6 주소를 찾습니다. 같은 이름에 IPv4 서버를 한 대 더 등록하면 A 질문에 주소 레코드가 두 개 돌아올 수도 있습니다.

AAAA가 돌아와도 사용자의 네트워크에서 그 서버까지 IPv6 경로가 이어진다는 보장은 없습니다. 이름에 어떤 주소가 공지됐는지, 현재 환경에서 어느 주소로 연결할 수 있는지는 따로 확인해야 합니다.
