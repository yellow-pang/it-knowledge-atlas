---
{
  "id": "server-certificate",
  "name": "서버 인증서와 이름 확인",
  "aliases": [
    "Server Certificate",
    "서버인증서",
    "TLS 인증서",
    "인증서 검증"
  ],
  "tags": [
    "도메인 이름",
    "인증 경로",
    "SAN"
  ],
  "domains": [
    "security"
  ],
  "definition": "서버 인증서는 서버의 공개 키와 서비스 이름 등의 정보를 연결해 클라이언트가 상대를 확인하는 데 쓰는 전자 문서입니다.",
  "summary": "신뢰할 수 있는 발급 경로를 가진 인증서라도 접속하려던 서비스의 이름에 맞아야 합니다. 이름 확인은 같은 서버에서 여러 사이트를 운영할 때도 필요합니다.",
  "relations": [
    {
      "id": "tls",
      "type": "prerequisite"
    },
    {
      "id": "dns",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "RFC 9525",
      "url": "https://www.rfc-editor.org/rfc/rfc9525.html",
      "checked": "2026-12-12",
      "scope": "6절의 기준 식별자 구성과 인증서가 제시한 DNS 이름 대조"
    },
    {
      "title": "RFC 8446",
      "url": "https://www.rfc-editor.org/rfc/rfc8446.html",
      "checked": "2026-12-12",
      "scope": "4.4.2절과 4.4.3절의 인증서 및 서명 확인"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료를 대조하고 설명과 회상 과제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "study.example과 notes.example이 같은 IP 주소입니다. 유효한 인증서의 DNS 이름이 notes.example 하나뿐이면 study.example에 접속할 때 이름 검사를 통과할까요?",
    "answer": "통과하지 않습니다. 사용자가 요청한 이름은 study.example인데 인증서에 적힌 이름은 notes.example뿐입니다. IP 주소를 함께 쓰는지는 이 불일치를 없애지 않습니다."
  }
}
---

주소창에 https://study.example을 입력했다고 합시다. 브라우저는 주소에 적힌 study.example을 상대에게 기대하는 이름으로 삼습니다.

DNS가 돌려준 IP 주소는 어디로 연결할지 알려 줍니다. 한 주소에서 여러 웹사이트를 제공할 수 있으므로 IP 주소를 찾는 일과 상대의 이름을 확인하는 일은 다릅니다.

서버가 보낸 인증서에서 서비스 이름을 나타내는 항목을 살펴봅니다. 예를 들어 인증서의 대체 이름(SAN) 목록에 notes.example만 있다면 study.example과 일치하지 않습니다.

이름이 맞는 것만으로 모든 확인이 끝나지도 않습니다. 브라우저는 인증서의 유효 기간과 신뢰할 수 있는 발급 경로를 확인합니다. 일반적인 TLS 1.3 인증서 교환에서는 서버가 공개 키에 대응하는 개인 키를 가지고 있다는 서명도 검증합니다.
