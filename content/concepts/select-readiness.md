---
{
  "id": "select-readiness",
  "name": "select와 준비된 파일 집합",
  "aliases": [
    "select 함수",
    "입출력 다중화"
  ],
  "tags": [
    "fd_set",
    "준비 상태"
  ],
  "domains": [
    "computer-systems"
  ],
  "definition": "select는 여러 디스크립터를 한꺼번에 살펴 지정한 입출력을 기다리지 않고 시도할 수 있는 대상을 집합으로 돌려주는 호출입니다.",
  "summary": "관심 있는 번호들을 집합에 넣어 호출하면 결과에는 준비된 번호만 남습니다. 반복해서 같은 대상을 감시하려면 매번 관심 목록을 복원해야 합니다.",
  "relations": [
    {
      "id": "file-descriptor",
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
      "title": "Linux man-pages · select(2)",
      "url": "https://man7.org/linux/man-pages/man2/select.2.html",
      "scope": "읽기 가능 상태의 의미와 호출 뒤 바뀌는 집합 및 반복 시 초기화",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조하고 설명과 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "입력 집합이 6과 7이고 첫 결과에 6만 남았습니다. 집합을 복원하지 않고 다시 호출하면 7에 자료가 와도 놓칠 수 있나요?",
    "answer": "그렇습니다. 첫 호출에서 결과 집합이 바뀌어 7을 감시하지 않게 됩니다. 원래의 두 번호를 다시 준비해야 합니다."
  }
}
---

알림 표시기가 세 센서의 파이프 3번, 4번, 5번에서 오는 정보를 표시합니다. 하나씩 읽으며 기다리면 조용한 3번 때문에 5번의 자료 처리가 늦어질 수 있습니다.

세 번호를 읽기 집합에 넣고 select를 호출합니다. 5번만 준비됐다면 결과 집합에는 5번만 남습니다. 이 집합을 그대로 다음 호출에 넘기면 3번과 4번은 아예 확인 대상에서 빠집니다.

원래 집합은 따로 보관하고 매번 복사해 넘깁니다. 읽을 준비가 됐다는 표시에는 통로가 끝나 즉시 0을 반환하는 상황도 포함됩니다. 실제 데이터를 받았는지, 통로를 정리할지는 읽기 결과를 보고 정합니다.
