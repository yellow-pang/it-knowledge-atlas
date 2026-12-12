---
{
  "id": "two-pointers",
  "name": "양끝에서 만나는 투 포인터",
  "aliases": [
    "Two pointers",
    "두 포인터 탐색"
  ],
  "tags": [
    "알고리즘",
    "배열 탐색"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "양끝 투 포인터는 정렬된 배열의 가장 작은 값과 가장 큰 값부터 짝을 지어 비교하며 후보 범위를 줄이는 방법입니다.",
  "summary": "합이 너무 작거나 클 때 어느 쪽을 버려도 해를 놓치지 않는지 정렬 순서로 설명할 수 있습니다.",
  "relations": [
    {
      "id": "array",
      "type": "prerequisite"
    },
    {
      "id": "sorting",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "USACO Guide · Two Pointers",
      "url": "https://usaco.guide/silver/two-pointers",
      "checked": "2026-12-12",
      "scope": "정렬된 배열에서 목표 합을 찾을 때 한쪽 끝을 제외할 수 있는 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "정렬된 [2, 4, 6]에서 합 8을 찾았습니다. 합 12도 6을 두 번 더해 만들 수 있을까요?",
    "answer": "서로 다른 두 위치가 필요하다면 불가능합니다. 위치가 하나인 6을 두 번 선택할 수 없습니다."
  }
}
---

두 상자를 함께 실어 무게를 정확히 10kg으로 맞춥니다. 무게가 [1, 3, 5, 7, 12]kg인 경우 처음 양끝 합은 13입니다. 12는 가장 작은 1과 더해도 너무 무거우므로 다른 짝을 찾을 필요 없이 제외합니다.

이제 1과 7의 합은 8입니다. 1은 남은 가장 큰 값과 더해도 부족하므로 제외합니다. 다음 양끝 3과 7은 합이 정확히 10입니다.

포인터가 각각 한 방향으로만 움직여 정렬된 배열에서는 O(n)에 끝납니다. 먼저 정렬이 필요하다면 그 시간도 포함합니다. 한 상자를 두 번 쓰지 않으려면 두 위치가 같아지기 전에 비교를 끝냅니다.
