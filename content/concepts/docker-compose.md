---
{
  "id": "docker-compose",
  "name": "Docker Compose",
  "aliases": [
    "도커 컴포즈",
    "도커컴포즈",
    "DockerCompose",
    "docker-compose",
    "compose.yaml"
  ],
  "tags": [
    "서비스 이름",
    "포트 매핑",
    "시작 순서"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Docker Compose는 앱에 필요한 여러 컨테이너와 이들의 연결 방법을 설정 파일에 적어 함께 관리하는 도구입니다.",
  "summary": "앱과 데이터베이스를 함께 실행해도 어디에서 접속하는지에 따라 주소가 다릅니다. 같은 Compose 네트워크 안에서는 서비스 이름과 컨테이너 내부 포트를 씁니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "container-image"
    },
    {
      "type": "related",
      "id": "dns"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Docker Compose · README",
      "url": "https://github.com/docker/compose",
      "checked": "2026-12-12",
      "scope": "Compose 파일에서 여러 컨테이너를 정의하고 docker compose up으로 실행하는 방식"
    },
    {
      "title": "Docker Docs · Networking in Compose",
      "url": "https://docs.docker.com/compose/how-tos/networking/",
      "checked": "2026-12-12",
      "scope": "기본 네트워크에서 서비스 이름을 찾는 방식과 호스트·컨테이너 포트의 차이"
    },
    {
      "title": "Docker Docs · Control startup order in Compose",
      "url": "https://docs.docker.com/compose/how-tos/startup-order/",
      "checked": "2026-12-12",
      "scope": "depends_on, service_healthy 조건과 healthcheck의 역할"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "기본 Compose 네트워크에 web과 db가 있습니다. db는 내부 5432번 포트로 연결을 받고 호스트의 127.0.0.1 주소에 55432번으로 연결해 뒀습니다. web과 호스트의 도구는 각각 어디로 접속할까요?",
    "answer": "web은 같은 네트워크의 서비스 이름과 내부 포트인 db:5432로, 호스트 도구는 호스트에 열어 둔 127.0.0.1:55432로 접속합니다."
  }
}
---

학습 앱은 web, 데이터베이스는 db라는 이름을 붙여 compose.yaml 파일에 적습니다. Compose에서 이렇게 실행할 대상을 서비스라고 합니다. docker compose up을 실행하면 설정에 따라 컨테이너가 만들어지고 기본 네트워크에 연결됩니다.

네트워크에서 한 프로그램이 연결을 받는 번호를 포트라고 합니다. 이 예에서 db는 내부의 5432번 포트로 연결을 받습니다. 같은 네트워크의 web은 db라는 이름으로 상대를 찾고 5432번으로 접속합니다.

개발 컴퓨터인 호스트에서 직접 확인할 때는 별도 연결을 쓸 수 있습니다. 호스트의 127.0.0.1 주소에 55432번 포트를 열어 db의 5432번에 연결했다면 호스트 도구는 55432번으로 접속합니다.

주소를 맞췄어도 시작 직후에는 연결이 실패할 수 있습니다. 데이터베이스가 아직 준비 중일 수 있기 때문입니다. db가 연결을 받을 수 있는지 검사하도록 설정하고 web의 시작 조건을 service_healthy로 두면 Compose가 그 검사 통과를 기다립니다.
