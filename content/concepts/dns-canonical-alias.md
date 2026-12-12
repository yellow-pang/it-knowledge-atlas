---
{
  "id": "dns-canonical-alias",
  "name": "DNS 별칭 레코드",
  "aliases": [
    "CNAME 레코드",
    "Canonical Name"
  ],
  "tags": [
    "정식 이름",
    "별칭 조회"
  ],
  "domains": [
    "network"
  ],
  "definition": "CNAME은 하나의 DNS 이름이 다른 정식 이름을 가리키는 별칭임을 나타내는 레코드입니다.",
  "summary": "주소가 자주 바뀌는 서버에 여러 별칭을 붙일 수 있습니다. 조회자는 별칭이 안내한 이름에서 원래 찾던 유형의 데이터를 다시 찾습니다.",
  "relations": [
    {
      "id": "dns-address-records",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 1034",
      "url": "https://www.rfc-editor.org/rfc/rfc1034.html",
      "scope": "3.6.2절의 별칭 추적 및 질의 재개",
      "checked": "2026-12-12"
    },
    {
      "title": "IETF · RFC 2181",
      "url": "https://www.rfc-editor.org/rfc/rfc2181.html",
      "scope": "10.1절의 별칭과 다른 데이터 공존 제한",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "이름 하나에 메일 수신처와 웹 주소를 함께 공지하려 합니다. 그 이름을 CNAME으로 만들면 무엇이 충돌할까요?",
    "answer": "그 이름에 필요한 MX 레코드와 CNAME이 충돌합니다. 주소와 메일 정보를 직접 두거나 별칭을 둘 다른 이름을 정해야 합니다."
  }
}
---

팀의 문서 사이트 docs.example과 안내 사이트 help.example이 같은 호스트를 사용합니다. 각각의 이름에서 origin.example을 가리키는 CNAME을 두고 실제 IPv4 주소는 origin.example의 A 레코드에 기록합니다.

docs.example의 A를 찾는 중 CNAME을 만나면 origin.example의 A를 찾아야 합니다. 응답에 필요한 자료가 이미 함께 왔다면 그 자료를 쓸 수 있습니다. 서버 주소가 바뀌어도 정식 이름의 주소 정보만 수정할 수 있습니다.

일반적인 DNS 데이터에서 별칭을 둔 이름에 별도의 A나 MX를 함께 둘 수 없습니다. 또 이 과정은 이름에서 주소를 찾는 일입니다. 브라우저 주소 표시줄을 새 주소로 바꾸는 웹 리디렉션과는 동작하는 단계가 다릅니다.
