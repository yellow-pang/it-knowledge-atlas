---
{
  "id": "selection-sort",
  "name": "선택 정렬",
  "aliases": [
    "Selection sort",
    "최댓값 선택 정렬"
  ],
  "tags": [
    "알고리즘",
    "비교 정렬"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "선택 정렬은 아직 정리하지 않은 구간에서 한쪽 끝에 둘 항목을 골라 그 자리로 옮기는 과정을 반복합니다.",
  "summary": "비교할 때마다 자리를 바꾸지 않고 옮길 대상을 정한 뒤 한 번만 교환할 수 있습니다.",
  "relations": [
    {
      "id": "sorting",
      "type": "prerequisite"
    },
    {
      "id": "bubble-sort",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Runestone Academy · The Selection Sort",
      "url": "https://runestone.academy/ns/books/published/pythonds3/SortSearch/TheSelectionSort.html",
      "checked": "2026-12-12",
      "scope": "남은 구간의 최댓값을 찾아 끝으로 옮기는 순회와 교환 횟수"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "[3, 2, 1, 4]에서 최댓값을 뒤로 보내는 첫 단계에 비교는 몇 번 필요하고 실제 교환은 몇 번이면 될까요?",
    "answer": "네 항목에서 최댓값을 찾는 비교는 세 번입니다. 4가 이미 끝에 있어 자기 자신과의 교환을 생략하면 0번입니다."
  }
}
---

상자 무게 [5, 2, 4, 1]을 가벼운 순으로 놓습니다. 전체를 살펴 가장 무거운 5의 위치를 기억했다가 맨 끝의 1과 교환합니다. 이제 [1, 2, 4, 5]이고 5의 자리가 확정됩니다.

다음에는 앞의 세 상자만 검사합니다. 최대인 4가 이미 세 번째라면 교환을 생략할 수 있습니다. 하지만 앞의 값이 모두 정렬됐다는 사실은 최댓값 하나의 위치만으로 판단할 수 없습니다.

항목이 n개인 기본 구현은 n-1번, n-2번 순으로 비교 횟수가 줄어도 합계는 n(n-1)/2번입니다. 교환은 많아야 n-1번입니다. 이동 비용과 비교 비용이 다를 때 두 수치를 분리해서 볼 필요가 있습니다.
