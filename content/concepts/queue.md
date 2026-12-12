---
{
  "id": "queue",
  "name": "큐",
  "aliases": [
    "Queue",
    "FIFO"
  ],
  "tags": [
    "선입선출",
    "enqueue",
    "dequeue",
    "대기열"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "큐는 먼저 들어온 항목을 먼저 꺼내는 자료구조입니다.",
  "summary": "예약을 접수한 순서대로 안내하려면 새 신청을 뒤에 더하고 가장 오래 기다린 사람을 앞에서 꺼냅니다. 중간에 새 신청이 와도 앞사람은 바뀌지 않습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "ordered-list"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST 알고리즘·자료구조 사전 · Queue",
      "url": "https://xlinux.nist.gov/dads/HTML/queue.html",
      "checked": "2026-12-12",
      "scope": "뒤로 삽입하고 앞에서 꺼내는 선입선출"
    },
    {
      "title": "NIST 알고리즘·자료구조 사전 · Stack",
      "url": "https://xlinux.nist.gov/dads/HTML/stack.html",
      "checked": "2026-12-12",
      "scope": "가장 늦게 넣은 항목을 먼저 꺼내는 방식과 비교"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "달, 별, 해를 순서대로 접수하고 첫 요청을 꺼낸 뒤 구름을 넣었습니다. 남은 순서를 말하고 프린터 두 대의 완료 순서도 같을지 설명해 보세요.",
    "answer": "별, 해, 구름 순으로 꺼냅니다. 선입선출은 꺼내는 순서를 정합니다. 여러 대가 동시에 일하면 작업 시간에 따라 완료 순서는 달라질 수 있습니다."
  },
  "comparisonTable": {
    "caption": "달, 별, 해를 차례로 넣고 꺼내기",
    "columns": [
      "순서",
      "큐",
      "스택"
    ],
    "rows": [
      [
        "첫째",
        "달",
        "해"
      ],
      [
        "둘째",
        "별",
        "별"
      ],
      [
        "셋째",
        "해",
        "달"
      ]
    ]
  }
}
---

대기열 뒤에 항목을 넣는 동작은 enqueue, 앞에서 하나를 꺼내는 동작은 dequeue입니다. 앞과 뒤가 서로 다른 역할을 합니다.

달, 별, 해 세 권의 인쇄 요청이 순서대로 들어왔습니다. 큐에서 첫 요청을 꺼내면 달입니다. 별과 해가 기다리는 중에 구름이 들어오면 별, 해, 구름 순으로 남습니다.

같은 세 권을 스택에 넣고 처음 꺼냈다면 결과는 해입니다. 큐는 오래 기다린 순서가 중요할 때, 스택은 방금 한 일을 먼저 되돌릴 때 쓰기 좋습니다.

프린터가 두 대라면 먼저 꺼내 작업을 시작한 책이 더 두꺼워 나중에 끝날 수도 있습니다. 큐가 정한 것은 요청을 꺼내는 순서입니다.
