---
{
  "id": "docker-container-dns",
  "name": "Docker의 컨테이너 이름 해석",
  "aliases": [
    "Embedded DNS",
    "컨테이너 네트워크 별칭"
  ],
  "tags": [
    "서비스 탐색",
    "이름 해석"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Docker는 사용자 정의 네트워크에서 같은 네트워크에 연결된 컨테이너의 이름이나 별칭을 주소로 해석하는 내장 DNS를 제공합니다.",
  "summary": "프로그램 설정에 변할 수 있는 컨테이너 IP를 고정하는 대신 공유 네트워크에서 사용하는 이름을 둘 수 있습니다. 조회자가 어느 네트워크에 있는지가 중요합니다.",
  "relations": [
    {
      "id": "docker-user-bridge",
      "type": "prerequisite"
    },
    {
      "id": "dns",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Docker Docs · Bridge network driver",
      "url": "https://docs.docker.com/engine/network/drivers/bridge/",
      "scope": "사용자 정의 브리지의 이름과 별칭 해석",
      "checked": "2026-12-12"
    },
    {
      "title": "Docker Docs · Networking",
      "url": "https://docs.docker.com/engine/network/",
      "scope": "기본 브리지의 DNS 설정과 사용자 정의 네트워크에 내장된 DNS의 외부 질의 처리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 호스트의 다른 프로젝트에서 search라는 별칭이 조회되지 않습니다. 무엇을 먼저 비교할까요?",
    "answer": "조회하는 앱과 대상 컨테이너가 같은 사용자 정의 네트워크에 붙어 있는지, 그 네트워크에 해당 별칭을 등록했는지 확인합니다."
  }
}
---

개발용 게시판에서 검색 서버를 교체했더니 IP 주소가 바뀌었습니다. 앱 설정 파일에 옛 주소가 남아 있어 검색만 실패합니다. 같은 사용자 정의 브리지에서 검색 서버의 별칭을 search로 유지하는 구성을 생각해 봅니다.

앱이 새로 연결할 때 search를 조회하면 Docker가 그 네트워크에서 등록된 주소를 찾아 줍니다. 외부 서비스의 이름을 질문하면 내장 DNS가 호스트에 설정된 DNS 서버로 질의를 전달할 수 있습니다.

기본 브리지의 컨테이너는 이름 해석 방식이 다를 수 있습니다. 노트북의 브라우저도 보통 컨테이너 전용 이름을 모릅니다. 앱이 예전에 해석한 주소나 열린 연결을 계속 사용하는 경우에는 이름을 유지해도 전환이 즉시 끝나지 않습니다.
