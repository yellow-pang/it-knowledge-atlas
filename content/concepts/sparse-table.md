---
{
  "id": "sparse-table",
  "name": "희소 테이블의 구간 최솟값",
  "aliases": [
    "Sparse table",
    "정적 구간 최솟값"
  ],
  "tags": [
    "알고리즘",
    "구간 자료구조"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "희소 테이블은 변하지 않는 배열에서 길이가 2의 거듭제곱인 구간들의 답을 미리 계산해 두는 자료구조입니다.",
  "summary": "겹쳐서 비교해도 결과가 바뀌지 않는 최솟값은 준비한 두 구간만으로 답을 얻을 수 있습니다.",
  "relations": [
    {
      "id": "segment-tree",
      "type": "prerequisite"
    },
    {
      "id": "prefix-sum",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Sparse Table - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/data_structures/sparse-table.html",
      "checked": "2026-12-12",
      "scope": "길이가 2의 거듭제곱인 두 구간을 겹쳐서 최솟값을 상수 시간에 조회하는 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "길이가 7인 구간에서 최댓값을 구할 때 길이 4인 두 구간이 한 칸 겹쳐도 괜찮을까요?",
    "answer": "같은 값을 두 번 후보에 올려도 최댓값은 달라지지 않습니다. 양 끝에서 각각 네 칸을 잡으면 전체를 덮습니다."
  }
}
---

기온 [8, 5, 7, 2, 6, 4]의 여섯 날 전체에서 가장 낮은 값을 찾습니다. 길이 6을 넘지 않는 가장 큰 2의 거듭제곱은 4입니다. 앞 네 날의 최솟값과 뒤 네 날의 최솟값은 각각 2입니다.

두 구간이 셋째와 넷째 날에서 겹칩니다. 2를 두 번 비교해도 최솟값은 여전히 2입니다. 그러나 두 구간의 합을 그대로 더하면 7과 2가 두 번씩 들어가므로 같은 방법이 구간 합에도 맞는 것은 아닙니다.

길이별 요약을 O(n log n)의 시간과 공간으로 준비하면 구간 최솟값 조회는 O(1)입니다. 중간의 기온이 자주 바뀐다면 이미 저장한 많은 구간의 답을 다시 고쳐야 할 수 있습니다.
