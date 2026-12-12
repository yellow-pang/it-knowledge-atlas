---
{
  "id": "linked-list",
  "name": "연결 리스트",
  "aliases": [
    "Linked List",
    "연결리스트",
    "단일 연결 리스트",
    "Singly Linked List"
  ],
  "tags": [
    "노드",
    "다음 항목",
    "중간 삽입"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "연결 리스트는 각 항목에 다음 항목을 가리키는 정보를 두어 순서를 나타내는 자료구조입니다.",
  "summary": "어디에 끼워 넣을지 이미 안다면 뒤의 값을 모두 옮기지 않고 연결만 바꿀 수 있습니다. 몇 번째인지만 아는 경우에는 그 자리까지 찾아가는 수고가 듭니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "ordered-list"
    },
    {
      "type": "compare",
      "id": "array"
    },
    {
      "type": "related",
      "id": "queue"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST 알고리즘·자료구조 사전 · Linked list",
      "url": "https://xlinux.nist.gov/dads/HTML/linkedList.html",
      "checked": "2026-12-12",
      "scope": "다음 항목 링크, 첫 항목과 순차 접근"
    },
    {
      "title": "Open Data Structures (Java) · 3.1 SLList",
      "url": "https://opendatastructures.org/ods-java/3_1_SLList_Singly_Linked_Li.html",
      "checked": "2026-12-12",
      "scope": "노드의 값과 다음 참조, 연결 변경과 앞에서부터의 순회"
    },
    {
      "title": "Open Data Structures (Java) · 2.1 ArrayStack",
      "url": "https://opendatastructures.org/ods-java/2_1_ArrayStack_Fast_Stack_O.html",
      "checked": "2026-12-12",
      "scope": "get과 set의 위치 접근, add(i,x)의 뒤쪽 이동과 용량 확장"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "다음 항목만 가리키는 11 → 15 → 18에서 15 뒤에 17을 넣습니다. 15를 가리키는 정보가 이미 있다면 어떤 연결을 어떻게 바꿀까요? 맨 앞에서 출발해 두 번째 항목 뒤에 넣으려면 무엇을 더 해야 할까요?",
    "answer": "17이 기존의 다음 항목 18을 가리키게 한 뒤 15가 17을 가리키게 합니다. 맨 앞만 안다면 먼저 11에서 연결을 한 번 따라가 두 번째 항목 15를 찾아야 합니다."
  },
  "comparisonTable": {
    "caption": "11, 15, 18의 순서를 유지하면서 다루기",
    "columns": [
      "작업",
      "배열",
      "단일 연결 리스트"
    ],
    "rows": [
      [
        "세 번째 읽기",
        "해당 칸 바로 읽기",
        "첫 노드에서 두 번 이동"
      ],
      [
        "15를 찾은 뒤 17 삽입",
        "빈 끝 칸으로 18 이동 후 17 쓰기",
        "17을 18에, 15를 17에 연결"
      ]
    ]
  }
}
---

값과 연결 정보를 한데 묶은 항목을 노드라고 합니다. 여기서는 각 노드가 바로 다음 노드만 가리키는 단일 연결 리스트를 씁니다. 첫 노드가 어디 있는지 따로 기억하고, 마지막 노드는 다음이 없다고 표시합니다.

도서 번호 11 → 15 → 18에서 화살표는 다음 노드를 뜻합니다. 세 번째 책을 보려면 첫 노드 11에서 시작해 15를 거쳐 18에 도착합니다. 배열처럼 세 번째 위치를 바로 지정할 수는 없습니다.

이제 15 노드를 가리키는 정보를 가지고 있다고 합시다. 15 뒤에 17을 넣으려면 새 노드 17이 우선 15의 다음 노드인 18을 가리키게 합니다. 그런 다음 15의 연결을 17로 바꿉니다. 결과는 11 → 15 → 17 → 18입니다.

순서를 거꾸로 바꿔 15부터 17에 연결하면 어떻게 될까요? 기존 연결을 따로 저장해 두지 않았다면 15에서 18로 이어지던 길을 잃습니다. 뒤쪽 노드가 여럿이어도 첫 연결만 잘 보존하면 줄줄이 따라갈 수 있습니다.
