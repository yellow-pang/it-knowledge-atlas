---
{
  "id": "docker-entry-command",
  "name": "Docker 기본 실행 명령",
  "aliases": [
    "ENTRYPOINT",
    "CMD"
  ],
  "tags": [
    "이미지 설정",
    "실행 인수"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Docker 이미지의 ENTRYPOINT는 기본 실행 프로그램을 정하고 CMD는 기본 명령이나 그 프로그램에 전달할 기본 인수를 지정합니다.",
  "summary": "두 항목을 배열로 적는 실행 형식에서는 ENTRYPOINT 뒤에 CMD가 붙습니다. 컨테이너를 시작할 때 새 인수를 주면 기본 인수 묶음이 교체됩니다.",
  "relations": [
    {
      "id": "container-image",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Docker Docs · Dockerfile reference",
      "url": "https://docs.docker.com/reference/dockerfile",
      "scope": "실행 형식 ENTRYPOINT와 CMD의 결합, 실행 시 전달한 인수의 우선순위",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "기본 인수로 출력 형식과 저장 위치가 함께 들어 있습니다. 실행할 때 출력 형식만 새로 넘기면 저장 위치는 유지될까요?",
    "answer": "실행 형식의 CMD 묶음 전체가 대체됩니다. 저장 위치도 필요하다면 함께 넘기거나 프로그램 자체의 기본값을 확인해야 합니다."
  }
}
---

이미지 하나로 사진 크기를 여러 방식으로 줄이려 합니다. ENTRYPOINT에 변환 프로그램을 넣고 CMD에는 너비 옵션과 기본값 800을 넣었습니다. 사용자가 인수를 지정하지 않으면 이 프로그램이 기본 너비로 사진을 처리합니다.

작은 화면용 이미지를 만들 때 너비 옵션과 320을 새로 주면 프로그램은 유지되고 기본 인수 묶음만 바뀝니다. 기본값의 마지막 숫자만 바뀐다고 생각하고 320만 주면 필요한 옵션 이름까지 사라질 수 있습니다.

이 설명은 프로그램과 인수를 각각 배열로 적는 실행 형식을 기준으로 합니다. 문자열을 셸에서 처리하는 ENTRYPOINT는 CMD와 실행 시 인수를 무시할 수 있습니다. 원하는 명령과 실제 프로세스에 전달되는 인수를 나란히 비교해 봅니다.
