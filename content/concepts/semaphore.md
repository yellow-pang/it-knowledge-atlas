---
{
  "id": "semaphore",
  "name": "세마포어와 동시 사용 한도",
  "aliases": [
    "Semaphore",
    "세마포어",
    "Counting Semaphore",
    "계수 세마포어"
  ],
  "tags": [
    "허가 수",
    "wait",
    "signal"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "세마포어는 사용할 수 있는 허가의 수를 세면서 작업의 진입과 대기를 조절하는 동기화 수단입니다.",
  "summary": "전자책 변환 작업을 동시에 두 개까지만 허용한다면 허가 두 개를 준비합니다. 두 작업이 허가를 쓴 동안 세 번째 작업은 하나가 돌아올 때까지 기다립니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "thread"
    },
    {
      "type": "compare",
      "id": "mutex"
    },
    {
      "type": "related",
      "id": "process-state"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "UIC Operating Systems · Process Synchronization",
      "url": "https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/5_Synchronization.html",
      "checked": "2026-12-12",
      "scope": "5.6 Semaphores의 계수 세마포어와 wait·signal"
    },
    {
      "title": "Python · threading",
      "url": "https://docs.python.org/3/library/threading.html",
      "checked": "2026-12-12",
      "scope": "Semaphore 객체의 내부 카운터와 acquire·release"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "허가가 두 개인 세마포어에서 A와 B가 하나씩 얻고 C가 기다립니다. B가 실패한 뒤 허가를 돌려주지 않았습니다. A가 정상 종료해 하나를 반환하면 C는 시작할 수 있나요? 이후 한도에는 어떤 영향이 있나요?",
    "answer": "C는 A가 돌려준 허가를 얻어 시작할 수 있습니다. B의 허가가 계속 누락돼 있으면 이후에 돌려 쓰는 허가는 하나만 남아 동시에 한 작업만 처리할 수 있습니다."
  }
}
---

허가 수를 2로 시작합니다. Python의 세마포어처럼 허가를 얻는 연산은 수가 양수이면 1을 줄이고, 0이면 기다린다고 합시다. 수를 확인하고 줄이는 과정에 다른 획득 연산이 끼어들 수 없습니다.

A가 허가를 얻으면 1, B도 얻으면 0이 됩니다. C는 기다립니다. 지금은 두 작업이 허가를 모두 썼기 때문에 대기 중인 작업이 있어도 새로 시작할 수 없습니다.

B가 끝나 허가를 하나 돌려주면 C가 그 허가를 얻고 시작할 수 있습니다. 여전히 A와 C 두 작업만 실행 중입니다. 변환이 실패해도 이미 얻은 허가는 돌려주어야 합니다.

두 작업이 동시에 하나의 결과 파일에 제목을 쓰면 내용이 섞일 수 있습니다. 허가 두 개로 정한 전체 작업 수의 한도와 결과 파일에 한 번에 한 작업만 쓰게 하는 규칙은 따로 생각해야 합니다.
