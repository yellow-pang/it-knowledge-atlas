---
{
  "id": "container-image",
  "name": "컨테이너 이미지와 레이어",
  "aliases": [
    "Container Image",
    "Docker Image",
    "Image Layer",
    "도커 이미지",
    "이미지 레이어",
    "이미지와 레이어"
  ],
  "tags": [
    "읽기 전용",
    "쓰기 레이어",
    "파일 시스템"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "컨테이너 이미지는 실행에 필요한 파일과 설정을 묶은 패키지이며, 레이어는 파일의 추가나 수정 같은 변경을 담는 층입니다.",
  "summary": "같은 이미지로 컨테이너 두 개를 만들면 읽기 전용 레이어를 공유할 수 있습니다. 실행 중 한쪽에서 파일을 고치면 그 컨테이너만의 쓰기 레이어에 바뀐 내용이 남습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "container"
    },
    {
      "type": "related",
      "id": "docker-compose"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Docker Learn · What is a container?",
      "url": "https://docs.docker.com/learn/content/what-is-a-container/",
      "checked": "2026-12-12",
      "scope": "컨테이너의 프로세스 격리와 커널 공유, 가상 머신과 Docker Desktop의 리눅스 실행 환경"
    },
    {
      "title": "Docker Learn · How image layers and the build cache work",
      "url": "https://docs.docker.com/learn/content/how-image-layers-and-the-build-cache-work/",
      "checked": "2026-12-12",
      "scope": "읽기 전용 레이어 공유, A container adds one writable layer 절의 변경 위치와 컨테이너 제거 결과"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "이미지의 제목 파일에 ‘학습’이 적혀 있습니다. 공유 저장소 없이 같은 이미지로 A와 B를 만들고 A에서만 ‘복습’으로 고쳤습니다. A와 B, 원본 이미지에서 새로 만든 C는 각각 무엇을 읽고 그 이유는 무엇일까요?",
    "answer": "A는 ‘복습’, B와 C는 ‘학습’을 읽습니다. 수정은 A 전용 쓰기 레이어에만 남고 원본 이미지의 읽기 전용 레이어는 그대로입니다."
  }
}
---

학습 앱의 바탕이 되는 이미지에는 실행 도구가 들어 있습니다. 그 위에 앱 파일과 ‘학습’이라고 적힌 제목 파일을 추가해 새 이미지를 만듭니다. 두 이미지에서 똑같은 바탕 레이어는 같은 저장소에서 재사용할 수 있습니다.

이 새 이미지로 A와 B라는 컨테이너를 만듭니다. Docker는 이미지의 읽기 전용 레이어 위에 컨테이너마다 별도의 쓰기 레이어를 두고, 겹친 층을 하나의 파일 공간으로 보여 줍니다.

제목 파일을 외부 저장소와 연결하지 않은 상태에서 A가 제목을 ‘복습’으로 수정합니다. A가 그 파일을 다시 읽으면 위쪽 쓰기 레이어의 ‘복습’이 보입니다. B는 자기 쓰기 레이어에 변경이 없어 이미지의 ‘학습’을 그대로 읽습니다.

A를 제거하면 해당 쓰기 레이어도 사라집니다. 같은 이미지로 새로 만든 C는 ‘학습’으로 시작합니다. 앞으로 만드는 모든 컨테이너의 기본 제목을 바꾸려면 수정한 제목 파일을 넣은 새 이미지를 만들어 사용할 수 있습니다.
