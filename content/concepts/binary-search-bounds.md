---
{
  "id": "binary-search-bounds",
  "name": "이진 탐색의 하한과 상한",
  "aliases": [
    "Lower bound",
    "Upper bound"
  ],
  "tags": [
    "알고리즘",
    "이진 탐색"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "정렬된 배열에서 하한은 목표값 이상인 첫 위치이고 상한은 목표값을 초과하는 첫 위치입니다.",
  "summary": "같은 값이 여러 번 나오면 두 경계의 차이로 등장 횟수를 구할 수 있습니다.",
  "relations": [
    {
      "id": "binary-search",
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
      "title": "Algorithms for Competitive Programming · binary search",
      "url": "https://cp-algorithms.com/num_methods/binary_search.html",
      "checked": "2026-12-12",
      "scope": "이상인 첫 위치와 초과인 첫 위치로 같은 값의 반열린 구간 결정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "[1, 2, 2, 4]에 새 2를 넣되 기존 2들의 뒤에 두려면 어느 위치에 삽입할까요?",
    "answer": "0부터 센 상한 위치 3입니다. 기존 2 다음이자 4가 있던 위치에 넣습니다."
  }
}
---

시험 점수 [50, 70, 70, 70, 90]에서 70점을 받은 인원을 구합니다. 위치를 0부터 세면 처음으로 70 이상인 자리는 1이고 처음으로 70보다 큰 자리는 4입니다. 위치 1부터 4 직전까지이므로 3명입니다.

이진 탐색 중 가운데 값이 70이면 하한을 찾을 때는 그 위치도 답일 수 있어 왼쪽 경계를 더 조사합니다. 상한을 찾을 때는 70을 넘지 못했으므로 오른쪽으로 이동합니다.

80점은 두 경계가 모두 위치 4여서 차이가 0입니다. 90점의 상한은 배열 끝 다음인 5로 둡니다. 존재하지 않는 자리도 경계로 쓸 수 있으나 그 위치의 원소를 읽으면 범위를 벗어납니다.
