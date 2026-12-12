---
{
  "id": "insertion-sort",
  "name": "삽입 정렬",
  "aliases": [
    "Insertion sort",
    "직접 삽입 정렬"
  ],
  "tags": [
    "알고리즘",
    "비교 정렬"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "삽입 정렬은 앞부분의 정렬된 순서를 유지하면서 다음 항목을 그 안의 알맞은 위치에 끼워 넣습니다.",
  "summary": "새 항목보다 큰 값만 한 칸씩 옮기므로 처음부터 거의 정렬된 입력에서는 이동이 적습니다.",
  "relations": [
    {
      "id": "sorting",
      "type": "prerequisite"
    },
    {
      "id": "selection-sort",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Runestone Academy · The Insertion Sort",
      "url": "https://runestone.academy/ns/books/published/pythonds3/SortSearch/TheInsertionSort.html",
      "checked": "2026-12-12",
      "scope": "정렬된 앞부분을 유지하는 이동과 삽입 및 입력 순서에 따른 비용"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "정렬된 [1, 3, 5, 7] 뒤에 6이 도착했습니다. 앞으로부터 순서를 다시 만들 필요가 있을까요?",
    "answer": "7만 오른쪽으로 한 칸 옮기고 5 다음에 6을 넣으면 됩니다. 앞쪽 세 항목은 그대로 남습니다."
  }
}
---

번호표 [2, 5, 8, 4]의 앞 세 장이 이미 순서대로 놓여 있습니다. 마지막 번호 4를 손에 들고 바로 왼쪽의 8부터 비교합니다. 8과 5가 4보다 크므로 오른쪽으로 한 칸씩 옮깁니다.

2를 만나면 더 옮길 필요가 없습니다. 비어 있는 두 번째 자리에 4를 넣어 [2, 4, 5, 8]을 얻습니다. 같은 번호를 만났을 때도 이동을 멈추면 먼저 들어온 번호가 앞에 남습니다.

이미 정렬된 배열은 항목마다 바로 앞의 값만 확인해도 돼 시간이 O(n)입니다. 역순이면 새 항목마다 앞부분 전체를 옮기므로 O(n²)이 됩니다. 끼워 넣을 자리를 빠르게 찾더라도 배열에서 항목을 밀어야 하는 비용은 남습니다.
