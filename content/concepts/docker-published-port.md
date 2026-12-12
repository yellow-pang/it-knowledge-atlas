---
{
  "id": "docker-published-port",
  "name": "Docker 포트 공개",
  "aliases": [
    "Port Publishing",
    "포트 매핑"
  ],
  "tags": [
    "호스트 주소",
    "컨테이너 포트"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Docker 포트 공개는 호스트의 특정 주소와 포트로 들어오는 연결을 컨테이너 안의 지정한 포트로 전달하도록 연결하는 설정입니다.",
  "summary": "브라우저가 보는 호스트 포트와 앱이 실제로 기다리는 컨테이너 포트는 서로 달라도 됩니다. 호스트에서 어느 주소에 연결할지도 함께 정합니다.",
  "relations": [
    {
      "id": "docker-user-bridge",
      "type": "prerequisite"
    },
    {
      "id": "port-number",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Docker Docs · Port publishing and mapping",
      "url": "https://docs.docker.com/engine/network/port-publishing/",
      "scope": "호스트 IP와 포트를 컨테이너 포트에 매핑하는 방식, 기본 바인딩 범위와 루프백 지정",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "컨테이너 내부 포트를 5000으로 유지한 채 호스트의 7000으로 접속하려 합니다. 서버 프로그램의 포트를 바꿔야 할까요?",
    "answer": "호스트 7000번과 컨테이너 5000번을 연결하면 됩니다. 서버는 컨테이너에서 해당 요청을 받을 수 있는 주소에 바인딩해야 합니다."
  }
}
---

한 노트북에서 두 버전의 웹 서버를 비교합니다. 두 서버 모두 자기 컨테이너 안에서 8080번을 사용합니다. 호스트에서는 첫 번째 버전에 9001번을, 두 번째에는 9002번을 연결하면 두 화면을 나란히 열어 볼 수 있습니다.

두 번째 버전을 선택한 브라우저의 연결은 호스트 9002번을 거쳐 컨테이너 8080번으로 들어갑니다. 같은 사용자 정의 브리지의 다른 컨테이너가 직접 부를 때에는 그 서버의 컨테이너 주소와 8080번을 사용합니다.

호스트 주소를 생략하면 기본적으로 여러 네트워크 인터페이스에 포트가 공개될 수 있습니다. 로컬 확인용이라면 루프백 주소로 범위를 좁히고 사용 중인 Docker 버전과 네트워크 설정에서 실제 노출 범위를 확인합니다.
