---
{
  "id": "fork-copy-on-write",
  "name": "프로세스 복제와 쓰기 시 복사",
  "aliases": [
    "Copy on Write",
    "COW"
  ],
  "tags": [
    "fork",
    "물리 페이지"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "쓰기 시 복사는 프로세스를 복제할 때 초기에 물리 페이지를 공유하고 독립된 변경이 필요해지는 시점에 사본을 만드는 방식입니다.",
  "summary": "리눅스의 fork는 부모와 자식에게 구별되는 주소 공간을 제공합니다. 그렇다고 부모의 모든 데이터 바이트를 자식이 탄생하는 순간부터 따로 복사해야 하는 것은 아닙니다.",
  "relations": [
    {
      "id": "parent-child-process",
      "type": "prerequisite"
    },
    {
      "id": "virtual-memory",
      "type": "prerequisite"
    },
    {
      "id": "page-fault",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · fork(2)",
      "url": "https://man7.org/linux/man-pages/man2/fork.2.html",
      "scope": "부모와 자식의 분리된 메모리 및 리눅스의 쓰기 시 복사",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "전용 페이지 100개를 부모와 자식이 공유하다 자식이 서로 다른 두 페이지에만 여러 번 씁니다. 단순한 쓰기 시 복사 모형에서 데이터 페이지 사본은 몇 개가 필요한가요?",
    "answer": "처음 고치는 두 페이지에 대해 두 개입니다. 같은 전용 사본을 다시 고칠 때마다 사본이 하나씩 늘지는 않습니다. 관리용 메모리는 별개입니다."
  }
}
---

사전 서비스를 시작한 프로세스가 읽기 자료를 메모리에 올리고 자식 하나를 만듭니다. 두 프로세스는 같은 단어를 읽지만 일반적인 전용 메모리 영역에 있는 각자의 검색 횟수도 갱신합니다.

공유 중인 페이지를 자식이 처음 수정하면 운영체제는 필요할 때 그 페이지의 사본을 마련합니다. 자식 쪽 검색 횟수가 바뀌어도 부모는 이전 값을 봅니다. 계속 읽기만 하는 페이지들은 사본을 만들지 않고 유지할 수 있습니다.

복제 자체에도 페이지 표 등 관리 비용은 듭니다. 이후 얼마나 많은 페이지를 고치는지에 따라 추가 비용도 바뀝니다. 처음부터 변경을 함께 보려고 설정한 공유 메모리는 이 예와 다르게 동작합니다.
