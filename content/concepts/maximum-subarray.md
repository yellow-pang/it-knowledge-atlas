---
{
  "id": "maximum-subarray",
  "name": "최대 연속 부분 배열 합",
  "aliases": [
    "Kadane 알고리즘",
    "Maximum subarray"
  ],
  "tags": [
    "알고리즘",
    "연속 구간"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "최대 연속 부분 배열 합은 배열에서 한 항목 이상을 연이어 골랐을 때 얻을 수 있는 가장 큰 합입니다.",
  "summary": "현재 자리에서 끝나는 최선의 구간과 지금까지 발견한 전체 최선의 구간을 구별합니다.",
  "relations": [
    {
      "id": "prefix-sum",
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
      "title": "Search the subsegment with the maximum/minimum sum - Algorithms for Competitive Programming",
      "url": "https://cp-algorithms.com/others/maximum_average_segment.html",
      "checked": "2026-12-12",
      "scope": "음수인 누적 구간을 버리는 근거와 비어 있지 않은 최대 합 부분 구간"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "[-8, -3, -5]에서 반드시 하루 이상을 골라야 합니다. 최선의 합과 구간은 무엇인가요?",
    "answer": "둘째 날만 고른 -3입니다. 이웃한 음수를 더 붙일수록 합이 더 작아집니다."
  }
}
---

날짜별 포인트 변화가 [4, -6, 3, 5, -2]입니다. 날짜를 건너뛰지 않고 어느 기간에 포인트가 가장 많이 늘었는지 알아봅니다. 첫날에 끝나는 구간의 최선은 4이고 둘째 날에 끝나면 4와 -6을 더한 -2입니다.

셋째 날에는 앞의 -2까지 이어 붙인 1보다 3으로 새로 시작하는 쪽이 큽니다. 넷째 날까지 8로 늘고 마지막 날에는 6으로 줄어듭니다. 매번 최댓값을 따로 기록했으므로 답은 마지막의 6이 아닌 8입니다.

항목마다 이전 구간을 이을지 새로 시작할지만 결정해 한 번 순회합니다. 모두 음수일 수도 있다면 전체 최댓값을 무조건 0으로 두어서는 안 됩니다. 빈 구간을 허용했는지 먼저 확인합니다.
