---
{
  "id": "virtual-machine",
  "name": "가상 머신",
  "aliases": [
    "Virtual Machine",
    "VM",
    "가상머신",
    "가상 컴퓨터"
  ],
  "tags": [
    "하이퍼바이저",
    "게스트 운영체제",
    "호스트"
  ],
  "domains": [
    "infrastructure"
  ],
  "definition": "가상 머신은 실제 컴퓨터의 자원을 나눠 받아 자체 운영체제를 실행하는 가상의 컴퓨터입니다.",
  "summary": "물리 서버 한 대에서도 서로 다른 운영체제 환경을 만들 수 있습니다. 각 환경의 운영체제는 따로 동작하지만, 실제 계산과 저장에는 같은 장비의 자원이 쓰입니다.",
  "relations": [
    {
      "type": "compare",
      "id": "container"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Red Hat · What is a virtual machine?",
      "url": "https://www.redhat.com/en/topics/virtualization/what-is-a-virtual-machine",
      "checked": "2026-12-12",
      "scope": "호스트와 게스트의 관계, 하이퍼바이저의 CPU 실행 일정과 메모리·저장 공간 관리"
    },
    {
      "title": "Docker Learn · What is a container?",
      "url": "https://docs.docker.com/learn/content/what-is-a-container/",
      "checked": "2026-12-12",
      "scope": "컨테이너의 프로세스 격리와 커널 공유, 가상 머신과 Docker Desktop의 리눅스 실행 환경"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 물리 서버에서 리눅스 가상 머신 두 대가 동작합니다. 두 대의 운영체제 핵심부는 몇 개이며, 양쪽에서 계산을 많이 하면 왜 서로 느려질 수 있을까요?",
    "answer": "각 가상 머신이 자기 커널을 실행해 게스트 커널은 두 개입니다. 하이퍼바이저가 같은 물리 CPU의 처리 시간을 나눠 주므로 수요가 처리 능력을 넘으면 대기가 생길 수 있습니다."
  }
}
---

학습 앱이 기존 리눅스와 새 리눅스에서 모두 잘 도는지 확인하려고 합니다. 물리 서버는 한 대뿐입니다. 이 장비를 호스트라고 하고, 그 위에 만든 가상 머신 두 대를 게스트라고 합니다.

가상 머신을 만들고 자원을 나눠 주는 소프트웨어가 하이퍼바이저입니다. 각 게스트에는 가상으로 제공한 프로세서와 메모리, 디스크가 있습니다. 한 게스트에는 기존 리눅스를, 다른 게스트에는 새 리눅스를 설치합니다.

각 리눅스는 프로그램 실행과 메모리 사용을 관리하는 운영체제 핵심부인 커널을 따로 실행합니다. 따라서 새 커널을 시험하려고 한 게스트를 재시작할 때 다른 게스트까지 재시작할 필요는 없습니다.

한편 실제 연산은 호스트의 중앙처리장치(CPU)가 맡습니다. 두 게스트가 동시에 물리 CPU의 처리 능력보다 많은 계산을 요구하면 실행 차례를 기다려야 합니다. 한쪽에서 무거운 시험을 돌릴 때 다른 쪽의 응답 시간도 길어질 수 있습니다.
