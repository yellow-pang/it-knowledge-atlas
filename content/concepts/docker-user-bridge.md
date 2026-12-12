---
{
  "id": "docker-user-bridge",
  "name": "Docker 사용자 정의 브리지",
  "aliases": [
    "User-defined Bridge",
    "도커 브리지"
  ],
  "tags": [
    "컨테이너 통신",
    "네트워크 분리"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Docker의 사용자 정의 브리지는 같은 호스트에서 서로 통신할 컨테이너를 선택해 연결하는 가상 네트워크입니다.",
  "summary": "어떤 컨테이너들이 같은 브리지에 연결됐는지를 보면 직접 통신할 수 있는 범위를 파악할 수 있습니다. 목적에 따라 한 컨테이너를 여러 네트워크에 붙일 수도 있습니다.",
  "relations": [
    {
      "id": "container",
      "type": "prerequisite"
    },
    {
      "id": "ethernet-switch",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Docker Docs · Bridge network driver",
      "url": "https://docs.docker.com/engine/network/drivers/bridge/",
      "scope": "단일 Docker 호스트에서 브리지별 연결 범위와 기본 브리지 대비 차이",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "동일한 브리지에 이미 연결된 두 앱끼리 통신하려면 반드시 호스트 포트를 열어야 할까요?",
    "answer": "대상 프로그램이 해당 네트워크에서 요청을 받도록 설정돼 있다면 컨테이너 주소와 포트로 직접 통신할 수 있습니다."
  }
}
---

개발용 쇼핑몰에서 웹 화면은 주문 서버만 부르고 주문 서버는 데이터베이스에도 접근합니다. 한 호스트에서 화면과 주문 서버를 첫 브리지에, 주문 서버와 데이터베이스를 두 번째 브리지에 연결합니다.

주문 서버에는 두 네트워크의 연결 지점이 생깁니다. 화면과 데이터베이스는 공유하는 브리지가 없으므로 기본 브리지 격리 조건에서 서로의 컨테이너 주소로 곧바로 통신하는 경로를 갖지 않습니다.

데이터베이스 포트를 호스트에 공개하거나 별도 경로를 만들었다면 실제 접근 범위는 달라집니다. 다른 호스트에 있는 컨테이너도 같은 이름의 브리지를 만들었다는 이유만으로 이어지지는 않습니다. 실제 연결을 호스트별로 그려 봅니다.
