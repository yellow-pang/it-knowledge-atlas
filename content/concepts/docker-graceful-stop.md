---
{
  "id": "docker-graceful-stop",
  "name": "Docker의 컨테이너 종료 대기",
  "aliases": [
    "docker container stop",
    "STOPSIGNAL"
  ],
  "tags": [
    "종료 신호",
    "유예 시간"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Docker의 일반적인 리눅스 컨테이너 중지 절차는 주 프로세스에 종료 신호를 보내고 정리할 시간을 준 뒤 필요하면 강제로 종료합니다.",
  "summary": "기본 종료 신호는 SIGTERM입니다. 유예 시간이 지나면 강제 종료될 수 있으므로 프로그램이 신호를 받고 실제 정리까지 마치는지 확인해야 합니다.",
  "relations": [
    {
      "id": "container",
      "type": "prerequisite"
    },
    {
      "id": "signal-disposition",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Docker Docs · docker container stop",
      "url": "https://docs.docker.com/reference/cli/docker/container/stop/",
      "scope": "주 프로세스에 보내는 종료 신호와 강제 종료 전 대기",
      "checked": "2026-12-12"
    },
    {
      "title": "Docker Docs · Dockerfile reference",
      "url": "https://docs.docker.com/reference/dockerfile",
      "scope": "셸 형식 ENTRYPOINT가 신호 전달에 미치는 영향",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "서버가 중지 명령 뒤에도 새 요청을 계속 받다가 갑자기 끝납니다. 먼저 확인할 두 지점은 어디일까요?",
    "answer": "종료 신호가 실제 서버 프로세스까지 전달되는지와 서버가 신호를 받으면 새 요청 접수를 중단하도록 처리하는지 확인합니다."
  }
}
---

작업 대기열에서 송장을 꺼내는 프로그램을 교체하려 합니다. 이미 계산 중인 송장은 마치되 새 송장은 가져오지 않아야 합니다. 프로그램은 종료 신호를 받으면 다음 작업을 가져오는 동작부터 중단하도록 만들 수 있습니다.

실행 중인 처리와 결과 저장에 15초가 걸리는데 종료 유예 시간을 10초로 지정했다면 정리를 마치기 전에 SIGKILL을 받을 수 있습니다. 강제 종료된 뒤에는 정리 코드를 실행할 기회가 없습니다.

유예 시간만 늘려도 해결되지 않는 경우가 있습니다. 셸이 주 프로세스이고 실제 프로그램으로 신호를 넘기지 않으면 종료 절차를 시작하지도 못합니다. 어느 프로세스가 신호를 받으며 어떤 작업까지 끝냈는지 기록으로 확인합니다.
