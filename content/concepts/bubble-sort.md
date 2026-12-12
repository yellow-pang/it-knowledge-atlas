---
{
  "id": "bubble-sort",
  "name": "버블 정렬",
  "aliases": [
    "Bubble sort",
    "거품 정렬"
  ],
  "tags": [
    "알고리즘",
    "비교 정렬"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "버블 정렬은 이웃한 항목의 순서가 뒤바뀌었을 때 둘을 교환하며 같은 과정을 반복하는 정렬 방법입니다.",
  "summary": "앞에서 뒤로 비교하는 오름차순 정렬에서는 한 바퀴마다 아직 정리되지 않은 가장 큰 값이 맨 뒤에 도착합니다.",
  "relations": [
    {
      "id": "sorting",
      "type": "prerequisite"
    },
    {
      "id": "array",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Runestone Academy · The Bubble Sort",
      "url": "https://runestone.academy/ns/books/published/pythonds3/SortSearch/TheBubbleSort.html",
      "checked": "2026-12-12",
      "scope": "인접한 두 항목의 교환과 순회별 최댓값 배치 및 조기 종료"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "[2, 1, 4, 3]을 왼쪽부터 한 번 순회했습니다. 결과가 정렬됐으니 교환 횟수만 보고 멈출 수 있을까요?",
    "answer": "결과는 [1, 2, 3, 4]지만 두 번 교환했습니다. 교환이 없을 때 멈추는 구현이라면 다음 순회를 해야 조건을 확인합니다."
  }
}
---

발표 번호가 [4, 2, 3, 1] 순으로 놓여 있습니다. 왼쪽부터 두 개씩 비교해 큰 쪽이 오른쪽에 오게 합니다. 4와 2를 바꾸면 [2, 4, 3, 1]이고 다음에는 4와 3을 바꿔 [2, 3, 4, 1]이 됩니다.

마지막에 4와 1을 바꾸면 [2, 3, 1, 4]입니다. 4의 위치는 확정됐지만 가장 작은 1은 한 자리만 앞으로 왔습니다. 다음 순회에서는 뒤의 4를 빼고 세 항목만 검사합니다.

반대로 놓인 입력에서는 비교와 교환이 모두 O(n²)까지 늘어납니다. 한 바퀴 내내 교환이 없었는지 기록하는 구현이라면 이미 정렬된 입력에서는 인접한 쌍을 한 번씩만 확인하고 끝낼 수 있습니다.
