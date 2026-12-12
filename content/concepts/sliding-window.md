---
{
  "id": "sliding-window",
  "name": "합의 상한을 지키는 슬라이딩 윈도우",
  "aliases": [
    "Sliding window",
    "가변 길이 윈도우"
  ],
  "tags": [
    "알고리즘",
    "연속 구간"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "슬라이딩 윈도우는 연속한 구간의 양 경계를 움직이며 새로 들어오고 빠지는 항목만 반영하는 기법입니다.",
  "summary": "모든 값이 음수가 아니면 합이 상한을 넘은 구간을 오른쪽으로 더 늘려도 조건을 회복할 수 없습니다.",
  "relations": [
    {
      "id": "two-pointers",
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
      "title": "USACO Guide · Two Pointers",
      "url": "https://usaco.guide/silver/two-pointers",
      "checked": "2026-12-12",
      "scope": "두 경계를 같은 방향으로 전진시키는 연속 구간 탐색"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "[2, 2, 2, 5]에서 합을 5 이하로 유지합니다. 마지막 5를 넣었을 때 앞의 2를 하나만 빼도 될까요?",
    "answer": "앞에 2가 둘 남아 합이 9가 됩니다. 2를 두 번 빼고 5만 남겨야 상한을 지킵니다."
  }
}
---

노래 길이가 순서대로 [4, 2, 3, 1]분입니다. 연속한 노래를 최대 6분 동안 몇 곡까지 들을 수 있을까요? 첫 두 곡의 합은 6분이어서 두 곡을 기록합니다. 셋째를 더하면 9분이 됩니다.

앞에서 4분을 빼면 5분이 되어 조건을 회복합니다. 마지막 1분을 더하면 두 번째부터 네 번째까지 세 곡이 6분에 들어옵니다. 각 곡은 많아야 한 번 들어오고 한 번 나가므로 전체 시간은 O(n)입니다.

음수가 섞이면 이 규칙은 깨질 수 있습니다. 합의 상한이 5인 [7, -3]에서 7을 보자마자 빼면 두 항목의 합 4가 조건을 만족하는 경우를 놓칩니다.
