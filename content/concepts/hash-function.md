---
{
  "id": "hash-function",
  "name": "해시 함수",
  "aliases": [
    "Hash Function",
    "해시함수",
    "해쉬 함수",
    "해싱"
  ],
  "tags": [
    "해시 테이블",
    "나머지",
    "버킷"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "해시 함수는 도서 번호 같은 키를 일정한 규칙에 따라 정수로 바꾸는 함수입니다.",
  "summary": "해시 테이블은 이 정수를 이용해 어느 칸부터 찾을지 정합니다. 책 번호가 수백만 번까지 있어도 번호마다 한 칸씩 준비할 필요가 없습니다. 한 칸에 여러 번호가 모일 수 있으므로 실제 키도 함께 보관합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "dictionary"
    },
    {
      "type": "prerequisite",
      "id": "array"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST 알고리즘·자료구조 사전 · Hash function",
      "url": "https://xlinux.nist.gov/dads/HTML/hash.html",
      "checked": "2026-12-12",
      "scope": "키를 작은 범위의 정수로 변환하고 분산하는 목적"
    },
    {
      "title": "NIST 알고리즘·자료구조 사전 · Hash table",
      "url": "https://xlinux.nist.gov/dads/HTML/hashtab.html",
      "checked": "2026-12-12",
      "scope": "키를 배열 위치에 대응하는 딕셔너리와 충돌"
    },
    {
      "title": "Open Data Structures (Java) · 5.1 ChainedHashTable",
      "url": "https://opendatastructures.org/ods-java/5_1_ChainedHashTable_Hashin.html",
      "checked": "2026-12-12",
      "scope": "칸마다 둔 목록을 검색하는 find, 키 분포에 따른 목록 길이와 탐색 비용"
    },
    {
      "title": "TheAlgorithms/Java · HashMap.java",
      "url": "https://github.com/TheAlgorithms/Java/blob/master/src/main/java/com/thealgorithms/datastructures/hashmap/hashing/HashMap.java",
      "checked": "2026-12-12",
      "scope": "master의 computeHash와 search에서 해시 코드의 나머지로 칸을 구한 뒤 키를 검색하는 과정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "도서 번호를 5로 나눈 나머지로 0~4번 칸을 고릅니다. 12, 13, 17은 각각 어느 칸에 들어갈까요? 같은 칸에서는 번호를 하나씩 비교합니다. 12, 17, 22만 저장하도록 바꾸면 한 권을 찾을 때 최대 비교 횟수는 어떻게 달라지나요?",
    "answer": "12와 17은 2번, 13은 3번 칸입니다. 22도 나머지가 2라서 두 번째 목록은 전부 한 칸에 모입니다. 가장 긴 목록이 두 권에서 세 권으로 늘어 최대 비교 횟수도 두 번에서 세 번으로 늘어납니다."
  }
}
---

도서 번호로 읽은 횟수를 찾는 표를 만듭니다. 번호는 크고 듬성듬성하므로 일단 다섯 칸만 마련합니다. 각 칸에는 도서 번호와 읽은 횟수를 짝지어 모읍니다. 이런 칸을 버킷이라고 합니다.

여기서는 도서 번호를 5로 나눈 나머지를 해시값으로 삼아 칸을 고릅니다. 12는 5를 두 번 빼면 2가 남으므로 2번 칸입니다. 13은 3번, 17은 5를 세 번 빼면 2가 남으므로 다시 2번 칸입니다.

17을 찾을 때도 같은 계산으로 2번 칸에 갑니다. 그 안에 12와 17이 순서대로 있다면 12를 지나 17에 적힌 횟수를 읽습니다. 다른 칸의 13은 확인할 필요가 없습니다.

도서 번호가 12, 17, 22라면 어떨까요? 모두 나머지가 2입니다. 다른 네 칸은 비고 한 칸의 목록만 길어집니다. 실제로 자주 쓰는 키가 여러 칸에 고르게 퍼지는지 살펴야 하는 이유입니다.

TheAlgorithms의 Java 해시 맵 예제에서는 키에서 먼저 해시 코드라는 정수를 구한 뒤 칸 수로 나눈 나머지를 이용합니다. 이때도 칸을 고르는 계산과 그 안에서 키를 찾는 과정은 따로 있습니다.
