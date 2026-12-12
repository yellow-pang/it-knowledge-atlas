---
{
  "id": "cache-coherence",
  "name": "캐시 일관성",
  "aliases": [
    "Cache Coherence",
    "Cache Coherency",
    "캐시 일관성 유지",
    "캐시일관성"
  ],
  "tags": [
    "MSI",
    "무효화",
    "멀티코어"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "캐시 일관성은 여러 코어가 같은 메모리 위치의 사본을 가지고 있을 때 그 위치에 대한 쓰기 순서와 읽기 결과가 서로 맞도록 하는 성질입니다.",
  "summary": "한 코어가 값을 바꾸면 다른 코어에 남은 옛 사본을 그대로 쓰지 못하게 할 수 있습니다. 이 규칙만으로 여러 명령을 한 번에 실행한 효과까지 얻지는 못합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "cache-write-policy"
    },
    {
      "type": "related",
      "id": "thread"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Cornell CS 3410 · Cache Coherency",
      "url": "https://www.cs.cornell.edu/courses/cs3410/2025fa/notes/cachecoherency.html",
      "checked": "2026-12-12",
      "scope": "MSI의 공유·수정·무효 상태, 일관성과 여러 명령의 원자성 차이"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "MSI 방식에서 A와 B가 같은 블록을 공유하다 A가 값 4를 5로 고쳤습니다. 다른 접근 없이 쓰기가 끝난 직후 두 사본의 상태와 B가 다음에 읽을 값을 설명하세요.",
    "answer": "A는 수정 상태 M, B는 무효 상태 I입니다. B는 낡은 사본을 재사용할 수 없어 새 값 5를 받아 읽습니다."
  }
}
---

명령을 실행하는 CPU 내부의 각 처리 단위를 코어라고 합니다. 코어 A와 B의 캐시에 같은 블록의 사본이 있고, 그 안에 완료한 문제 수 4가 들어 있습니다.

세 가지 상태로 사본을 관리하는 MSI 방식을 살펴봅시다. 두 코어가 읽기만 할 때 두 사본은 공유 상태(S)입니다. A가 값을 5로 쓰려면 먼저 그 블록을 혼자 바꿀 권한을 얻습니다.

B의 사본은 무효 상태(I)가 되고, A가 고친 블록은 수정 상태(M)가 됩니다. 쓰기가 완료된 뒤 B가 다시 읽으면 자기 캐시에 남은 4로 곧바로 응답할 수 없습니다. 최신 값 5를 받아야 합니다.

그런데 두 코어가 처음부터 각각 4를 읽어 두었다면 둘 다 5를 계산해 쓸 수 있습니다. 마지막 쓰기까지 두 코어가 같은 순서로 보더라도 결과는 5입니다. 두 번 증가시켜 6을 만들려면 읽고 더하고 쓰는 과정까지 조정해야 합니다.
