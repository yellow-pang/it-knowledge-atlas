---
{
  "id": "docker-restart-policy",
  "name": "Docker 재시작 정책",
  "aliases": [
    "Restart Policy",
    "unless-stopped",
    "on-failure"
  ],
  "tags": [
    "종료 코드",
    "자동 기동"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Docker 재시작 정책은 컨테이너의 종료 상태와 중지 경위에 따라 Docker가 그 컨테이너를 다시 실행할지 정하는 설정입니다.",
  "summary": "정상 종료 자체가 성공인 작업과 계속 실행돼야 하는 서버의 정책은 다를 수 있습니다. 운영자가 중지한 상태를 다음 기동에도 유지할지도 정합니다.",
  "relations": [
    {
      "id": "container",
      "type": "prerequisite"
    },
    {
      "id": "docker-graceful-stop",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Docker Docs · Start containers automatically",
      "url": "https://docs.docker.com/engine/containers/start-containers-automatically/",
      "scope": "정책별 종료 코드 조건, 수동 중지 뒤 동작 및 데몬 재시작 시 차이",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "성공하면 종료 코드 0, 실패하면 1을 반환하는 변환기를 오류 때만 다시 실행하려 합니다. 어떤 정책이 적절할까요?",
    "answer": "on-failure를 선택하고 재시도 상한을 검토합니다. 도중에 일부 생성한 파일을 다음 실행이 어떻게 처리할지도 정합니다."
  }
}
---

하루치 보고서를 만들고 종료하는 프로그램과 요청을 계속 받는 서버가 있습니다. 두 컨테이너 모두 항상 재시작하도록 만들면 보고서가 정상적으로 완성된 직후에도 같은 작업을 다시 시작할 수 있습니다.

on-failure는 0이 아닌 종료 코드로 끝났을 때 다시 실행하며 재시도 횟수를 제한할 수 있습니다. always는 정상 종료해도 재시작합니다. 운영자가 직접 중지하면 즉시 다시 뜨지 않지만 Docker 데몬이 재시작할 때는 다시 실행될 수 있습니다.

unless-stopped는 수동으로 멈춘 상태를 데몬 재시작 뒤에도 유지할 때 유용합니다. 어느 정책을 써도 프로세스가 종료되지 않고 요청만 처리하지 못하는 상태라면 종료에 따른 재시작은 일어나지 않습니다.
