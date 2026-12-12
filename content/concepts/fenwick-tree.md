---
{
  "id": "fenwick-tree",
  "name": "펜윅 트리",
  "aliases": [
    "Fenwick tree",
    "Binary indexed tree"
  ],
  "tags": [
    "알고리즘",
    "구간 자료구조"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "펜윅 트리는 배열의 일부 구간 합을 겹쳐 저장해 한 항목의 증감과 앞에서부터의 합 조회를 빠르게 처리합니다.",
  "summary": "1부터 세는 구현에서는 위치 번호의 이진 표현에서 가장 오른쪽 1이 나타내는 값으로 담당 구간의 길이를 정합니다.",
  "relations": [
    {
      "id": "prefix-sum",
      "type": "prerequisite"
    },
    {
      "id": "binary-number",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Fenwick Tree - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/data_structures/fenwick.html",
      "checked": "2026-12-12",
      "scope": "1부터 시작하는 인덱스의 최하위 1비트를 이용한 부분 합 조회와 증가량 반영"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "위치 12가 이진수 1100이면 몇 칸을 맡으며 12까지 합을 구할 때 다음에 읽을 위치는 어디일까요?",
    "answer": "가장 오른쪽 1은 4를 나타냅니다. 9에서 12까지 네 칸을 맡고 다음에는 12에서 4를 뺀 8번을 읽습니다."
  }
}
---

일곱 날의 누적 걸음 수를 자주 확인하면서 지난 날짜의 수치를 수정합니다. 위치 7은 이진수 111이어서 길이 1인 7일째만 맡습니다. 위치 6은 110이어서 길이 2인 5일부터 6일까지를 맡습니다.

7일까지의 합은 7번 칸에서 시작해 길이 1을 뺀 6번, 다시 길이 2를 뺀 4번의 합을 더합니다. 4번은 1일부터 4일까지를 맡으므로 모든 날이 한 번씩 들어갑니다.

5일째 값이 늘면 5번과 6번에 증가량을 반영합니다. 다음 위치 8은 이 표의 범위를 벗어납니다. 조회는 구간 길이를 빼고 갱신은 더하는 방식으로 각각 O(log n)에 처리합니다. 0부터 세는 구현에는 같은 이동식을 그대로 쓸 수 없습니다.
