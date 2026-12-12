---
{
  "id": "close-on-exec",
  "name": "실행 이미지 교체 시 자동 닫기",
  "aliases": [
    "FD_CLOEXEC",
    "O_CLOEXEC"
  ],
  "tags": [
    "디스크립터 상속",
    "실행 경계"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "실행 이미지 교체 시 자동 닫기는 exec가 성공할 때 지정한 파일 디스크립터가 새 프로그램에 남지 않도록 하는 설정입니다.",
  "summary": "새 코드가 실행돼도 열린 파일 번호가 기본적으로 이어질 수 있습니다. 파일을 여는 시점에 어떤 번호를 다음 프로그램에 남길지 정하면 불필요한 연결을 줄일 수 있습니다.",
  "relations": [
    {
      "id": "exec-program-image",
      "type": "prerequisite"
    },
    {
      "id": "pipe-eof",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · open(2)",
      "url": "https://man7.org/linux/man-pages/man2/open.2.html",
      "scope": "새 디스크립터의 기본 상속과 O_CLOEXEC",
      "checked": "2026-12-12"
    },
    {
      "title": "Linux man-pages · execve(2)",
      "url": "https://man7.org/linux/man-pages/man2/execve.2.html",
      "scope": "실행 이미지 교체 뒤 유지되는 디스크립터",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "자동 닫기를 설정한 파일을 가진 부모가 자식을 만듭니다. 자식이 exec를 하기 전과 성공한 뒤에 그 번호는 어떻게 달라지나요?",
    "answer": "일반적인 fork 직후에는 자식도 번호를 갖습니다. 자식의 exec가 성공하면 그 번호가 닫히며 부모가 가진 번호에는 영향이 없습니다."
  }
}
---

보고서 생성기가 내부 작업용 파이프의 쓰기 단자를 갖고 있다가 자식을 만듭니다. 자식은 외부 변환 프로그램을 실행합니다. 이 변환 프로그램은 파이프를 사용하지 않습니다.

그런데 변환 프로그램에도 쓰기 번호가 남아 있다면 생성기가 자기 번호를 닫아도 읽기 쪽은 끝을 받지 못할 수 있습니다. 아무것도 쓰지 않는 사본도 열린 쓰기 단자에 포함되기 때문입니다.

해당 번호에 자동 닫기를 설정해 두면 자식이 새 프로그램으로 성공적으로 바뀔 때 그 번호가 닫힙니다. 부모의 번호는 그대로 남습니다. 이 설정은 단순히 자식을 만든 순간이나 실행 교체가 실패한 순간을 자동 닫기 시점으로 삼지 않습니다.
