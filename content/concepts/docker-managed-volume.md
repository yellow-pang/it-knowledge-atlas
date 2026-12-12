---
{
  "id": "docker-managed-volume",
  "name": "Docker 관리 볼륨",
  "aliases": [
    "Docker Volume",
    "Named Volume"
  ],
  "tags": [
    "데이터 보존",
    "마운트"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "Docker 볼륨은 컨테이너 내부의 지정한 위치에 연결해 사용하는 Docker 관리 저장 공간입니다.",
  "summary": "이름을 붙인 볼륨은 연결한 컨테이너를 삭제해도 따로 남습니다. 새 컨테이너에서 이전 자료를 쓰려면 같은 볼륨을 원하는 위치에 다시 연결해야 합니다.",
  "relations": [
    {
      "id": "container-image",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Docker Docs · Volumes",
      "url": "https://docs.docker.com/engine/storage/volumes/",
      "scope": "컨테이너와 독립적인 볼륨 수명 및 빈 볼륨 연결 시 기존 내용 복사",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "새 컨테이너가 빈 목록을 보여 줍니다. 기존 볼륨은 여전히 남아 있을 때 무엇을 비교할까요?",
    "answer": "새 컨테이너가 연결한 볼륨의 실제 이름과 연결 위치, 앱이 자료를 찾는 경로가 이전과 맞는지 확인합니다."
  }
}
---

개인 도서 관리 서버가 표지 파일을 내부 폴더에 저장합니다. 이미지를 교체하려고 컨테이너를 지우면 쓰기 레이어에만 있던 표지까지 사라질 수 있습니다. 처음부터 표지 폴더에 이름 있는 볼륨을 연결해 두면 저장 위치를 분리할 수 있습니다.

새 컨테이너도 같은 볼륨을 표지 폴더에 연결하면 기존 파일을 볼 수 있습니다. 비어 있는 새 볼륨을 이미지 안의 파일이 든 경로에 연결할 때에는 기본적으로 기존 파일을 볼륨으로 복사하는 동작도 고려합니다.

볼륨을 연결한 채 프로그램이 파일을 잘못 덮어쓰면 변경도 그대로 남습니다. 컨테이너를 다시 만든다고 이전 파일로 되돌아가지는 않습니다. 실행 환경을 교체할 수 있게 하는 일과 과거 자료를 복원할 수 있게 하는 일은 각각 준비합니다.
