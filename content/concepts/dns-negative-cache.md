---
{
  "id": "dns-negative-cache",
  "name": "DNS 부정 응답 캐시",
  "aliases": [
    "Negative Caching",
    "NXDOMAIN",
    "NODATA"
  ],
  "tags": [
    "SOA",
    "부정 TTL"
  ],
  "domains": [
    "network"
  ],
  "definition": "DNS 부정 응답 캐시는 이름이나 특정 유형의 기록이 없다는 결과를 한동안 보관해 같은 문의에 재사용합니다.",
  "summary": "이름 자체가 없는지, 이름은 존재하지만 요청한 유형이 없는지 구분합니다. 새 기록을 추가한 직후에도 이전의 부재 응답이 남아 있을 수 있습니다.",
  "relations": [
    {
      "id": "dns",
      "type": "prerequisite"
    },
    {
      "id": "dns-lookup-modes",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 2308",
      "url": "https://www.rfc-editor.org/rfc/rfc2308.html",
      "scope": "2절의 이름 부재와 유형 부재, 3절과 5절의 SOA 기반 부정 응답 보존 시간",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "IPv4 주소를 정상 조회한 직후 같은 이름에서 메일 교환기 정보만 없었습니다. 앞서 얻은 주소를 폐기해야 할까요?",
    "answer": "메일 교환기 유형의 부재만 확인한 상태입니다. 다른 유형의 기록까지 없다고 판단할 근거는 없습니다."
  }
}
---

학과에서 강의 사이트를 열기 전에 학생들이 미리 주소를 조회했습니다. 당시 이름이 없어 NXDOMAIN 응답이 캐시에 남았습니다. 관리자가 이름을 추가했는데도 일부 학생에게는 한동안 없다고 나옵니다.

권한 서버가 보낸 부정 응답에서 영역의 기본 정보를 담은 SOA 레코드를 확인합니다. 원래 SOA의 TTL이 600초이고 MINIMUM 값이 120초라면 둘 중 작은 120초가 부정 응답 TTL의 기준입니다. 캐시에서는 지나간 만큼 줄어듭니다.

이름에 IPv4 주소는 있지만 IPv6 주소만 없는 경우도 있습니다. 이런 NODATA 응답을 다른 유형까지 없다는 뜻으로 쓰면 유효한 주소를 놓칩니다. 서버가 응답하지 않은 상황도 이름이 없다는 답과 구별합니다.
