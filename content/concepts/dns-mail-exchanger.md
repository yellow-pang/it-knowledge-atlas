---
{
  "id": "dns-mail-exchanger",
  "name": "메일 교환기 레코드",
  "aliases": [
    "MX 레코드",
    "Mail Exchanger"
  ],
  "tags": [
    "메일 전달",
    "선호도"
  ],
  "domains": [
    "network"
  ],
  "definition": "MX 레코드는 특정 도메인의 메일을 받아 줄 서버 이름과 그 서버를 선택할 때의 선호도 값을 나타냅니다.",
  "summary": "메일 수신처를 찾을 때에는 웹 주소와 별개로 MX 레코드를 볼 수 있습니다. 여러 수신처가 있으면 선호도 숫자가 작은 항목이 우선입니다.",
  "relations": [
    {
      "id": "dns-address-records",
      "type": "prerequisite"
    },
    {
      "id": "dns-canonical-alias",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 1035",
      "url": "https://www.rfc-editor.org/rfc/rfc1035.html",
      "scope": "3.3.9절의 MX 선호도와 교환기 이름",
      "checked": "2026-12-12"
    },
    {
      "title": "IETF · RFC 2181",
      "url": "https://www.rfc-editor.org/rfc/rfc2181.html",
      "scope": "10.3절의 MX 대상과 주소 기록 조건",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 메일 서버의 선호도 값이 각각 50과 5입니다. 숫자가 큰 서버가 열 배 많은 편지를 받나요?",
    "answer": "5가 붙은 서버가 먼저 고려됩니다. 두 값을 나눈 결과로 전달 비율을 알 수는 없습니다."
  }
}
---

직원이 staff.example 도메인의 편지함을 씁니다. 이 회사는 웹 서버를 외부 업체에 맡기고 메일은 자체 서버 두 대로 받습니다. 웹 서버 주소를 바꿀 때 메일 수신처까지 옮길 필요는 없습니다.

staff.example의 MX 값으로 mail1.example에 10을, mail2.example에 30을 주었다고 합시다. 두 이름 중 먼저 고려할 대상은 mail1.example입니다. 실제 연결에는 이 이름이 가진 주소 레코드를 사용합니다.

선호도는 처리할 메일의 비율을 지정하지 않습니다. 또 MX의 대상 칸에는 주소를 가진 호스트 이름을 두어야 합니다. 그 이름을 다른 호스트의 CNAME으로 만들면 표준이 요구하는 대상 조건에 맞지 않습니다.
