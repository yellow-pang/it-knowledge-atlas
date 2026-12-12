---
{
  "id": "time-complexity",
  "name": "시간 복잡도",
  "aliases": [
    "Time Complexity",
    "시간복잡도",
    "빅오 표기법",
    "Big O"
  ],
  "tags": [
    "입력 크기",
    "최악의 경우",
    "비교 횟수"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "시간 복잡도는 입력 크기에 따라 문제를 푸는 데 필요한 연산 횟수가 어떻게 늘어나는지 나타냅니다.",
  "summary": "도서 번호를 한 번 확인할 때마다 한 번으로 셉니다. 맨 앞부터 차례로 보면 책이 두 배가 될 때 최대 확인 횟수도 두 배가 됩니다. 정렬된 목록을 절반씩 줄이면 최대 한 번만 더 살펴보면 됩니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "binary-search"
    },
    {
      "type": "related",
      "id": "array"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST 알고리즘·자료구조 사전 · Linear search",
      "url": "https://xlinux.nist.gov/dads/HTML/linearSearch.html",
      "checked": "2026-12-12",
      "scope": "항목을 하나씩 확인하는 탐색"
    },
    {
      "title": "NIST 알고리즘·자료구조 사전 · Binary search",
      "url": "https://xlinux.nist.gov/dads/HTML/binarySearch.html",
      "checked": "2026-12-12",
      "scope": "정렬된 배열의 구간 축소와 로그 시간"
    },
    {
      "title": "NIST 알고리즘·자료구조 사전 · Big-O notation",
      "url": "https://xlinux.nist.gov/dads/HTML/bigOnotation.html",
      "checked": "2026-12-12",
      "scope": "입력 크기에 따른 시간·메모리 사용량의 점근적 상한과 연산 기준"
    },
    {
      "title": "TheAlgorithms/Java · BinarySearch.java",
      "url": "https://github.com/TheAlgorithms/Java/blob/master/src/main/java/com/thealgorithms/searches/BinarySearch.java",
      "checked": "2026-12-12",
      "scope": "master의 search 메서드에서 가운데 선택, 비교 후 범위 축소와 재귀 호출 확인"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "도서 번호 1부터 10까지가 오름차순으로 있습니다. 11을 앞에서부터 순차 탐색할 때와 이진 탐색할 때 몇 개씩 확인할까요? 가운데가 둘이면 작은 쪽을 고릅니다. 책이 늘 때 횟수가 다르게 늘어나는 이유도 말해 보세요.",
    "answer": "순차 탐색은 10개를 모두 확인합니다. 이진 탐색은 5, 8, 9, 10까지 4개를 확인합니다. 한 번에 하나씩 제외하는 방법과 남은 범위를 절반 이하로 줄이는 방법의 차이입니다."
  },
  "comparisonTable": {
    "caption": "오름차순 도서 번호에서 최댓값보다 큰 번호 찾기",
    "columns": [
      "권수",
      "순차 탐색",
      "이진 탐색"
    ],
    "rows": [
      [
        "10권",
        "10번",
        "4번"
      ],
      [
        "10만 권",
        "10만 번",
        "17번"
      ]
    ]
  }
}
---

도서 번호 1부터 10까지 오름차순으로 놓고 11을 찾습니다. 어느 위치든 곧바로 읽을 수 있고, 정렬에 든 수고는 빼고 번호를 확인한 횟수만 셉니다.

앞에서부터 순차 탐색하면 10개를 모두 살펴봐야 합니다. 이진 탐색은 가운데가 둘이면 작은 쪽을 고릅니다. 5를 확인하면 6~10이 남고, 8을 확인하면 9와 10이 남습니다. 9와 10까지 보고 끝내므로 모두 네 번입니다.

책이 n권일 때 가장 많은 확인이 필요한 경우를 비교해 봅시다. 순차 탐색은 n번까지 걸립니다. 이진 탐색은 한 번 확인할 때마다 남은 권수가 절반 이하로 줄어듭니다. 십만 권도 16번 줄이면 한 권 이하가 남아 17번이면 충분합니다.

이렇게 절반씩 몇 번 줄일 수 있는지를 로그로 나타냅니다. 충분히 큰 입력에서 연산 횟수의 상한을 상수 배까지 허용해 표시하는 방법을 빅오라고 합니다. 두 방법의 최악의 경우를 각각 O(n), O(log n)으로 씁니다.

공개 예제 TheAlgorithms의 Java 이진 탐색 코드에서도 가운데 번호와 한 번 비교한 뒤 한쪽 구간만 다시 검사합니다. 첫 비교에서 찾을 수도 있습니다. 실제로 몇 초가 걸리는지는 비교 횟수만으로 알 수 없습니다.
