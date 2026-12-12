---
{
  "id": "hash-collision",
  "name": "해시 충돌",
  "aliases": [
    "Hash Collision",
    "해시충돌",
    "해쉬 충돌",
    "분리 연결법"
  ],
  "tags": [
    "체이닝",
    "키 비교",
    "해시 테이블"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "해시 충돌은 서로 다른 키가 같은 해시값을 얻는 현상입니다.",
  "summary": "도서 번호 두 개가 같은 칸에 배정되어도 각 책의 읽은 횟수를 따로 보존해야 합니다. 한 가지 방법은 같은 칸의 항목들을 연결하고 원래 번호까지 비교하는 것입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "hash-function"
    },
    {
      "type": "prerequisite",
      "id": "linked-list"
    },
    {
      "type": "related",
      "id": "linear-search"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST 알고리즘·자료구조 사전 · Collision",
      "url": "https://xlinux.nist.gov/dads/HTML/collision.html",
      "checked": "2026-12-12",
      "scope": "서로 다른 키의 해시값 일치"
    },
    {
      "title": "NIST 알고리즘·자료구조 사전 · Chaining",
      "url": "https://xlinux.nist.gov/dads/HTML/chaining.html",
      "checked": "2026-12-12",
      "scope": "연결 리스트를 이용한 충돌 처리"
    },
    {
      "title": "TheAlgorithms/Java · HashMap.java",
      "url": "https://github.com/TheAlgorithms/Java/blob/master/src/main/java/com/thealgorithms/datastructures/hashmap/hashing/HashMap.java",
      "checked": "2026-12-12",
      "scope": "master의 LinkedList.insert와 findKey에서 같은 키의 값 갱신, 새 키의 끝 삽입과 키 비교"
    },
    {
      "title": "Open Data Structures (Java) · 5.1 ChainedHashTable",
      "url": "https://opendatastructures.org/ods-java/5_1_ChainedHashTable_Hashin.html",
      "checked": "2026-12-12",
      "scope": "칸마다 둔 목록을 검색하는 find, 키 분포에 따른 목록 길이와 탐색 비용"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "도서 번호를 5로 나눈 나머지가 같은 항목을 한 목록에 넣습니다. 12번 책은 1회, 17번 책은 2회로 저장한 뒤 12번을 3회로 고칩니다. 충돌한 두 키와 최종 기록을 말하고, 22번 책이 없다는 사실은 어떻게 확인할까요?",
    "answer": "12와 17이 2번 칸에서 충돌합니다. 같은 키 12의 값만 바꿔 12번은 3회, 17번은 2회입니다. 22도 같은 칸을 찾지만 목록 끝까지 원래 번호가 일치하지 않아 기록이 없습니다."
  },
  "comparisonTable": {
    "caption": "2번 칸에 12번 책의 기록이 있을 때",
    "columns": [
      "작업",
      "키 비교 결과",
      "처리"
    ],
    "rows": [
      [
        "17 저장",
        "다른 키",
        "새 항목 추가"
      ],
      [
        "12 수정",
        "같은 키",
        "횟수만 변경"
      ],
      [
        "22 조회",
        "끝까지 불일치",
        "기록 없음"
      ]
    ]
  }
}
---

도서 번호를 5로 나눈 나머지가 칸 번호입니다. 12번 책을 한 번 읽어 2번 칸에 ‘12번, 1회’를 넣었습니다. 17번 책은 두 번 읽었는데 나머지가 똑같이 2입니다. 이때 2번 칸의 기록을 덮어쓰면 12번의 기록이 사라집니다.

칸마다 연결 리스트를 두는 방식으로 풀어 봅시다. 이 방법을 체이닝이라고 합니다. 2번 칸의 첫 항목을 보면 번호가 12입니다. 17과 다르므로 ‘17번, 2회’를 목록 끝에 덧붙입니다.

이제 12번의 누적 횟수를 3회로 고칩니다. 2번 칸의 첫 항목이 바로 12이므로 횟수만 바꿉니다. 같은 키를 다시 저장하는 일과 서로 다른 키가 충돌하는 일은 이렇게 구별합니다.

22를 찾을 때도 2번 칸을 확인합니다. 12도 17도 22와 다르고 다음 항목도 없으니 기록이 없다고 결론 내립니다. 한 칸의 목록이 길수록 이런 실패를 확인하는 데 더 많은 비교가 필요합니다.
