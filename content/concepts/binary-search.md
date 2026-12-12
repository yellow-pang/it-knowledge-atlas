---
{
  "id": "binary-search",
  "name": "이진 탐색",
  "aliases": [
    "Binary Search",
    "이분 탐색",
    "이진탐색",
    "이분탐색"
  ],
  "tags": [
    "탐색 범위",
    "가운데 항목",
    "비교 횟수"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "이진 탐색은 정렬된 자료의 가운데 항목과 목표를 비교해 탐색 범위를 절반씩 줄이는 방법입니다.",
  "summary": "번호가 작은 순으로 정리되어 있으면 가운데 번호보다 큰 값을 찾을 때 왼쪽 전체를 건너뛸 수 있습니다. 이 판단의 근거는 정렬 순서입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sorting"
    },
    {
      "type": "prerequisite",
      "id": "linear-search"
    },
    {
      "type": "compare",
      "id": "linear-search"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "NIST 알고리즘·자료구조 사전 · Binary search",
      "url": "https://xlinux.nist.gov/dads/HTML/binarySearch.html",
      "checked": "2026-12-12",
      "scope": "정렬된 배열의 중간 비교, 구간 절반 제외와 빈 범위 종료"
    },
    {
      "title": "NIST 알고리즘·자료구조 사전 · Linear search",
      "url": "https://xlinux.nist.gov/dads/HTML/linearSearch.html",
      "checked": "2026-12-12",
      "scope": "첫 일치까지 한 항목씩 비교하는 방식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 독립 검토 전.",
  "recall": {
    "question": "2, 4, 6, 8, 10, 12, 14에서 11을 찾습니다. 차례로 비교한 값과 없다고 판단하는 시점, 정렬이 필요한 이유를 말해 보세요.",
    "answer": "8보다 커서 오른쪽, 12보다 작아서 왼쪽, 10보다 커서 다시 오른쪽을 봅니다. 남은 범위가 비면 실패입니다. 정렬돼 있어야 제외한 절반에 목표가 없음을 보장할 수 있습니다."
  }
}
---

도서 번호가 [2, 4, 6, 8, 10, 12, 14]로 정렬돼 있고 10을 찾습니다. 가운데 8보다 10이 크므로 8 이하인 앞 네 개는 제외합니다.

남은 [10, 12, 14]의 가운데는 12입니다. 10이 더 작으므로 12와 14를 제외합니다. 마지막 10을 확인해 세 번 만에 찾습니다. 앞에서부터 순차 탐색하면 다섯 번입니다.

이번에는 11을 찾아봅시다. 11은 가운데 번호 8보다 크므로 10, 12, 14만 남깁니다. 이 중 가운데 번호 12보다 작으므로 이제 10만 남습니다. 11은 10보다 크지만 오른쪽에는 더 살펴볼 번호가 없습니다. 따라서 목록에 11은 없습니다.

목록 첫 값 2와 10의 자리가 바뀌어 있다면 첫 비교에서 10이 든 왼쪽을 버리게 됩니다. 정렬되지 않은 자료에서 한 번만 찾을 때는 순차 탐색과 정렬에 드는 수고도 함께 비교하세요.
