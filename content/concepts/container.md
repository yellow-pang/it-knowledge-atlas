---
{
  "id": "container",
  "name": "컨테이너",
  "aliases": [
    "Container",
    "Docker Container",
    "도커 컨테이너",
    "리눅스 컨테이너"
  ],
  "tags": [
    "프로세스 격리",
    "커널 공유",
    "볼륨"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "컨테이너는 프로그램이 볼 수 있는 파일과 실행 환경 등을 다른 프로그램과 분리해 실행하는 단위입니다.",
  "summary": "일반적인 리눅스 컨테이너들은 같은 커널 위에서 서로 다른 프로그램과 라이브러리를 쓸 수 있습니다. 컨테이너를 교체해도 남겨야 할 데이터는 따로 저장합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "virtual-machine"
    },
    {
      "type": "compare",
      "id": "virtual-machine"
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
      "title": "Docker Engine · Volumes",
      "url": "https://docs.docker.com/engine/storage/volumes/",
      "checked": "2026-12-12",
      "scope": "A volume’s lifecycle 절에서 컨테이너의 쓰기 영역과 볼륨의 수명, 같은 볼륨을 다시 연결하는 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "리눅스 호스트 하나에서 일반 Docker 컨테이너 두 개를 실행합니다. 커널은 어떻게 쓰나요? 앱 컨테이너를 제거하고 새로 만들 때 기존 연습 파일을 계속 읽으려면 처음부터 어디에 저장해야 할까요?",
    "answer": "두 컨테이너는 호스트의 리눅스 커널을 공유합니다. 예를 들어 이름을 붙인 볼륨에 연습 파일을 저장하고 그 볼륨을 보존해 새 컨테이너에도 연결합니다."
  },
  "comparisonTable": {
    "caption": "리눅스 실행 환경 두 개를 만들 때",
    "columns": [
      "구분",
      "가상 머신",
      "일반 리눅스 컨테이너"
    ],
    "rows": [
      [
        "분리 단위",
        "가상 컴퓨터",
        "프로세스 실행 환경"
      ],
      [
        "커널",
        "게스트마다 실행",
        "호스트 커널 공유"
      ],
      [
        "버전 차이 예",
        "서로 다른 커널",
        "서로 다른 앱 라이브러리"
      ]
    ]
  }
}
---

학습 앱과 문서 변환기는 같은 도구를 서로 다른 버전으로 써야 합니다. 두 프로그램을 각각 리눅스 컨테이너에 넣으면 각자 자기 파일 공간에서 필요한 버전을 실행할 수 있습니다.

실행 중인 프로그램을 프로세스라고 합니다. 일반적인 리눅스 컨테이너에서는 호스트의 커널이 각 컨테이너의 프로세스를 관리하며 서로 볼 수 있는 범위를 나눕니다. 가상 머신처럼 새 커널을 하나씩 시작하지 않아도 됩니다.

맥에서 Docker Desktop으로 리눅스 컨테이너를 쓸 때는 그 사이에 리눅스 가상 머신이 있습니다. 이때 컨테이너들이 공유하는 것은 그 가상 머신의 리눅스 커널입니다.

앱이 자기 컨테이너의 쓰기 영역에만 연습 파일을 만들었다면 그 컨테이너를 제거할 때 파일도 사라집니다. 파일을 유지하려면 컨테이너 밖에서 관리하는 저장 공간인 볼륨에 기록할 수 있습니다. 새 컨테이너를 만들 때 같은 볼륨을 연결하면 기존 파일을 다시 읽을 수 있습니다.
