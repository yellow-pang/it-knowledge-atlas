---
{
  "id": "segment-tree",
  "name": "세그먼트 트리",
  "aliases": [
    "Segment tree",
    "구간 트리"
  ],
  "tags": [
    "알고리즘",
    "구간 자료구조"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "세그먼트 트리는 배열 구간을 둘로 나누어 내려가며 각 구간의 요약값을 저장하는 이진 트리입니다.",
  "summary": "일부 값이 수정되면 그 자리가 포함된 구간만 다시 계산하고 다른 구간의 요약값은 재사용합니다.",
  "relations": [
    {
      "id": "tree",
      "type": "prerequisite"
    },
    {
      "id": "fenwick-tree",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Segment Tree - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/data_structures/segment_tree.html",
      "checked": "2026-12-12",
      "scope": "구간의 재귀적 분할과 자식 결과 결합을 통한 구간 조회 및 단일 갱신"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "[4, 8, 1, 6]의 구간 합 트리에서 맨 끝의 6을 9로 고쳤습니다. 앞쪽 두 항목의 합과 루트의 합은 각각 얼마인가요?",
    "answer": "앞쪽 합 12는 그대로입니다. 전체 합은 기존 19에 증가분 3을 더한 22입니다."
  }
}
---

네 교실의 빈자리가 [5, 2, 7, 3]개입니다. 연속된 교실 중 빈자리가 가장 적은 곳의 수치를 자주 조회합니다. 처음 두 교실의 최솟값은 2, 뒤 두 교실의 최솟값은 3이고 둘을 합친 전체의 최솟값은 2입니다.

둘째 교실의 빈자리가 6으로 늘면 앞쪽 최솟값이 5로 바뀝니다. 뒤쪽의 3은 그대로 두고 루트에서 5와 3을 비교해 3을 기록합니다. 해당 잎에서 루트로 가는 경로만 고친 셈입니다.

둘째부터 넷째까지를 물으면 둘째 하나와 뒤 두 교실의 요약을 합칩니다. 균형 있게 구간을 나누고 두 요약을 상수 시간에 합치면 한 자리 갱신과 구간 조회를 각각 O(log n)에 처리합니다.
