---
{
  "id": "parent-child-process",
  "name": "부모와 자식 프로세스",
  "aliases": [
    "Parent Process",
    "Child Process",
    "fork",
    "자식 프로세스"
  ],
  "tags": [
    "PID",
    "프로세스 생성",
    "쓰기 시 복사"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "다른 프로세스를 새로 만드는 쪽을 부모 프로세스, 그 결과로 생긴 실행 단위를 자식 프로세스라고 합니다.",
  "summary": "Linux에서 실행 흐름이 하나인 프로그램이 fork를 호출하면 같은 코드의 다음 줄을 두 프로세스가 이어서 실행할 수 있습니다. 호출 결과를 보면 어느 쪽이 자식인지 구별할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "process"
    },
    {
      "type": "related",
      "id": "thread"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Linux man-pages · fork(2)",
      "url": "https://man7.org/linux/man-pages/man2/fork.2.html",
      "checked": "2026-12-12",
      "scope": "부모와 자식의 반환값, 서로 다른 메모리 공간, Linux의 쓰기 시 복사"
    },
    {
      "title": "OSTEP 5장 · 프로세스 API",
      "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf",
      "checked": "2026-12-12",
      "scope": "fork 뒤 두 실행 흐름과 자식 PID"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "Linux에서 fork에 성공했습니다. 부모는 53을, 자식은 0을 돌려받았습니다. 자식의 실제 PID는 무엇이며, 처음에 5인 일반 변수를 자식만 6으로 바꾸면 부모에게는 얼마로 보일까요?",
    "answer": "부모가 받은 53이 자식 PID입니다. 자식 쪽 0은 fork의 반환값입니다. 공유하지 않은 일반 변수는 별도 주소 공간에 있으므로 부모에게는 5로 남습니다."
  }
}
---

검색 작업을 나눌 프로그램에 읽은 책 수 5가 일반 변수로 들어 있습니다. 이 프로그램이 fork를 한 번 호출해 자식 하나를 만드는 데 성공했다고 합시다.

부모에게는 새 자식의 프로세스 번호가 돌아오고 자식에게는 0이 돌아옵니다. 자식의 실제 프로세스 번호가 0이라는 뜻은 아닙니다. 두 프로그램 흐름이 각자 맡을 일을 선택하도록 호출 결과가 다르게 주어집니다.

자식이 물려받은 변수도 처음에는 5입니다. 자식만 여기에 1을 더하면 자식의 값은 6, 부모의 값은 여전히 5입니다. 이 예는 공유하도록 따로 설정하지 않은 일반 메모리를 사용합니다.

Linux는 처음부터 모든 메모리 내용을 두 벌로 복사하는 비용을 줄이기 위해 쓰기 시 복사 방식을 씁니다. 처음에는 같은 물리 메모리를 참조하다가 한쪽이 내용을 바꿀 때 필요한 부분을 분리할 수 있습니다.
