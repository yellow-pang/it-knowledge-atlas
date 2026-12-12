---
{
  "id": "file-descriptor",
  "name": "파일 디스크립터",
  "aliases": [
    "File Descriptor",
    "FD",
    "파일 서술자",
    "파일 기술자"
  ],
  "tags": [
    "open",
    "close",
    "파일 입출력"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "파일 디스크립터는 유닉스 계열 운영체제에서 프로세스가 열어 둔 파일 등을 가리키는 0 이상의 정수입니다.",
  "summary": "검색기가 목록 파일을 열 때는 파일 경로를 쓰지만, 이후에는 돌려받은 짧은 번호로 그 파일을 읽습니다. 파일을 닫으면 같은 번호가 다른 파일에 다시 배정될 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "process"
    },
    {
      "type": "related",
      "id": "parent-child-process"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · open(2)",
      "url": "https://man7.org/linux/man-pages/man2/open.2.html",
      "checked": "2026-12-12",
      "scope": "프로세스별 디스크립터 표, 비어 있는 번호 할당과 열린 파일 정보"
    },
    {
      "title": "Linux man-pages · close(2)",
      "url": "https://man7.org/linux/man-pages/man2/close.2.html",
      "checked": "2026-12-12",
      "scope": "번호 해제와 재사용"
    },
    {
      "title": "OSTEP 39장 · 파일과 디렉터리",
      "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/file-intro.pdf",
      "checked": "2026-12-12",
      "scope": "파일을 열고 반환된 번호로 읽는 과정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "서로 다른 프로세스 A와 B가 각각 목록 파일과 메모 파일을 열어 둘 다 3을 받았습니다. 어떻게 가능할까요? A가 닫은 뒤 같은 3을 새로 받았다면 이전 목록을 가리킨다고 믿어도 될까요?",
    "answer": "번호는 각 프로세스의 표에서 해석하므로 같은 3이 서로 다른 파일을 가리킬 수 있습니다. 닫힌 번호는 재사용할 수 있어 새로 연 파일을 확인해야 합니다."
  }
}
---

Linux에서 검색기 A가 목록 파일을 열도록 open을 호출했습니다. 성공해서 번호 3을 받았다면 A의 열린 파일 목록에서 3번 항목을 통해 그 파일에 접근할 수 있습니다.

다른 검색기 B가 별도로 메모 파일을 열어 똑같이 3을 받을 수도 있습니다. 번호를 찾는 표가 프로세스마다 있기 때문입니다. 번호만 비교해서는 두 작업이 같은 파일을 읽는지 알 수 없습니다.

A가 close로 3번을 닫으면 그 번호로 목록 파일에 접근하던 연결은 끊어집니다. 파일 자체를 삭제한 것은 아닙니다. 이후 A가 표지 파일을 열 때 비어 있는 3번을 다시 받을 수 있습니다.

이때 예전 번호 3을 저장해 두었다가 목록을 읽겠다고 쓰면 전혀 다른 파일을 읽을 수 있습니다. 파일을 연 시점부터 닫은 시점까지 그 번호가 무엇을 가리키는지 관리해야 합니다.
