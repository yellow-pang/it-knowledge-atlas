---
{
  "id": "docker-bind-mount",
  "name": "Docker 바인드 마운트",
  "aliases": [
    "Bind Mount",
    "호스트 경로 연결"
  ],
  "tags": [
    "파일 공유",
    "읽기 전용"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "바인드 마운트는 Docker 데몬이 실행되는 호스트의 파일이나 디렉터리를 컨테이너의 특정 경로에서 보이도록 연결합니다.",
  "summary": "개발자가 호스트 편집기에서 바꾼 파일을 컨테이너도 같은 위치에서 읽을 수 있습니다. 반대로 컨테이너의 변경도 원본에 반영될 수 있습니다.",
  "relations": [
    {
      "id": "container",
      "type": "prerequisite"
    },
    {
      "id": "docker-managed-volume",
      "type": "compare"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Docker Docs · Bind mounts",
      "url": "https://docs.docker.com/engine/storage/bind-mounts/",
      "scope": "호스트 경로를 컨테이너에 직접 연결하는 방식과 읽기 전용 옵션, 기존 파일 가림",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "노트북에서 원격 서버의 Docker에 작업을 요청했습니다. 노트북에만 있는 파일 경로를 지정해도 자동으로 전송될까요?",
    "answer": "바인드 마운트가 참조하는 쪽은 데몬 호스트입니다. 해당 서버에서 원본 파일을 사용할 수 있게 별도로 준비해야 합니다."
  }
}
---

매번 이미지를 다시 만들지 않고 안내 페이지 문구를 확인하고 싶습니다. 작업 폴더를 웹 컨테이너의 문서 경로에 연결하면 호스트에서 고친 파일을 서버가 다음에 읽을 때 반영할 수 있습니다.

이미지의 그 경로에 원래 있던 샘플 파일은 마운트가 덮는 동안 보이지 않습니다. 호스트의 빈 폴더를 연결했더니 샘플 페이지가 사라진 상황이라면 이미지가 잘못 만들어졌다고 결론 내리기 전에 연결한 경로를 확인합니다.

기본적으로 컨테이너에서 수정한 내용이 호스트 파일에도 남을 수 있습니다. 문서를 읽어 보여 주는 용도라면 읽기 전용으로 연결할 수 있습니다. 원격 Docker 데몬을 쓴다면 원본 경로가 어느 컴퓨터에 있는지도 확인해야 합니다.
