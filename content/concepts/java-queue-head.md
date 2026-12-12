---
{
  "id": "java-queue-head",
  "name": "Queue의 확인과 제거",
  "aliases": [
    "Queue.peek",
    "Queue.poll"
  ],
  "tags": [
    "Java",
    "대기열 처리"
  ],
  "domains": [
    "programming"
  ],
  "definition": "자바 Queue는 다음 항목을 확인만 하는 메서드와 실제로 꺼내는 메서드를 구분해 제공합니다.",
  "summary": "각 동작마다 빈 대기열을 예외로 알릴지 특별한 값으로 알릴지 선택할 수 있습니다.",
  "relations": [
    {
      "id": "queue",
      "type": "prerequisite"
    },
    {
      "id": "java-objects-equals",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.util.Queue",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Queue.html",
      "checked": "2026-12-12",
      "scope": "조회 및 제거 연산에서 빈 큐의 예외와 특별한 반환값의 차이"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 항목만 남았을 때 element()를 실행한 뒤 remove()를 실행하면 두 번째 호출에서 예외가 날까요?",
    "answer": "element는 확인만 합니다. 두 번째 호출이 같은 항목을 정상적으로 꺼내고 그때 큐가 비게 됩니다."
  },
  "comparisonTable": {
    "caption": "빈 대기열에서의 차이",
    "columns": [
      "동작",
      "null 반환",
      "예외 발생"
    ],
    "rows": [
      [
        "확인",
        "peek()",
        "element()"
      ],
      [
        "제거",
        "poll()",
        "remove()"
      ]
    ]
  }
}
---

인쇄 작업이 A, B 순서로 들어 있는 선입선출 큐에서 다음 인쇄 파일을 미리 보여 주려고 합니다. peek()를 두 번 불러도 A가 보입니다. poll()을 한 번 실행하면 A가 반환되면서 큐에서 빠지고 다음 peek()에는 B가 보입니다.

B까지 꺼낸 뒤에는 peek()와 poll() 모두 null을 줍니다. element()와 인수 없는 remove()는 각각 확인과 제거라는 역할은 같지만 빈 상태에서 NoSuchElementException을 던집니다.

아직 접수된 일이 없을 수 있는 미리보기에는 null을 검사하는 방법이 자연스럽습니다. 반드시 꺼낼 항목이 있어야 한다는 규칙을 확인하려면 예외를 활용할 수 있습니다. 빈 상태와 혼동하지 않도록 null을 실제 작업으로 넣지 않습니다.
