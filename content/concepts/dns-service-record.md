---
{
  "id": "dns-service-record",
  "name": "DNS 서비스 위치 레코드",
  "aliases": [
    "SRV 레코드",
    "Service Locator"
  ],
  "tags": [
    "포트 탐색",
    "가중치"
  ],
  "domains": [
    "network"
  ],
  "definition": "SRV 레코드는 주어진 도메인에서 특정 서비스를 제공하는 서버의 이름, 포트, 우선순위와 가중치를 알려 줍니다.",
  "summary": "SRV를 지원하는 프로그램은 서비스 종류와 전송 프로토콜을 함께 지정해 수신처를 찾습니다. 우선순위로 후보를 나누고 같은 순위 안에서 가중치를 고려합니다.",
  "relations": [
    {
      "id": "dns",
      "type": "prerequisite"
    },
    {
      "id": "port-number",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IETF · RFC 2782",
      "url": "https://www.rfc-editor.org/rfc/rfc2782.html",
      "scope": "서비스 이름과 프로토콜별 SRV 형식, Priority와 Weight의 적용 순서, Port와 Target의 의미",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "서비스를 다른 포트로 옮겼는데 호스트 이름은 같습니다. SRV를 지원하는 앱에 어떤 정보를 바꿔 알려야 할까요?",
    "answer": "대상 이름은 두고 해당 서비스와 프로토콜에 대한 SRV의 포트 값을 바꿉니다. 이전 답이 캐시에 남는 시간도 고려합니다."
  }
}
---

회사가 회의 서비스를 세 서버에서 제공합니다. 주 서버 두 대는 우선순위가 10이고 예비 서버는 20입니다. 업무용 앱은 서비스 이름과 TCP 같은 프로토콜을 넣은 이름으로 SRV를 조회합니다.

앱은 먼저 수치가 작은 10인 서버들을 고려합니다. 두 서버의 가중치가 1과 4라면 같은 우선순위 안에서 두 번째가 더 자주 선택되도록 합니다. 선택한 대상 이름의 주소를 찾고 레코드가 알려 준 포트로 연결합니다.

예비 서버의 가중치를 크게 해도 더 앞선 우선순위의 정상 서버들과 한꺼번에 추첨하지 않습니다. 가중치는 확률적인 선택에 쓰이므로 실제 동시 접속자 수를 정확히 나눠 주지도 않습니다. 클라이언트가 SRV를 활용해야 효과가 있습니다.
