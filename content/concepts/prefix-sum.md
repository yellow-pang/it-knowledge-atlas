---
{
  "id": "prefix-sum",
  "name": "누적 합",
  "aliases": [
    "Prefix sum",
    "구간 누적합"
  ],
  "tags": [
    "알고리즘",
    "구간 합"
  ],
  "domains": [
    "data-structures"
  ],
  "definition": "누적 합은 배열의 맨 앞에서 각 위치까지 더한 값을 미리 기록해 임의의 연속 구간 합을 구하는 방법입니다.",
  "summary": "두 누적값을 빼면 양쪽에 공통으로 들어 있던 앞부분이 사라집니다.",
  "relations": [
    {
      "id": "array",
      "type": "prerequisite"
    },
    {
      "id": "time-complexity",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "USACO Guide · Introduction to Prefix Sums",
      "url": "https://usaco.guide/silver/prefix-sums",
      "checked": "2026-12-12",
      "scope": "처음부터 각 위치까지의 합을 저장한 뒤 두 경계의 차로 구간 합 계산"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "판매량 누적표가 [0, 4, 9, 9, 15]라면 셋째 날 하루의 판매량은 얼마인가요?",
    "answer": "셋째 날까지 9에서 둘째 날까지 9를 빼면 0입니다. 누적량이 같은 이틀 사이에는 증가분이 없습니다."
  }
}
---

네 날의 독서량이 [3, 5, 2, 6]쪽입니다. 첫날 직전까지 읽은 분량을 0으로 두고 날짜순으로 더해 [0, 3, 8, 10, 16]을 만듭니다. 누적표의 번호는 며칠 치를 담았는지 나타냅니다.

둘째 날부터 넷째 날까지는 나흘치 합 16에서 첫날까지의 합 3을 빼서 13쪽입니다. 둘째 날까지의 합 8을 빼면 구하려는 둘째 날도 빠집니다. 첫날부터 물어보는 경우에는 맨 앞의 0을 뺍니다.

항목이 n개라면 표를 만드는 시간과 추가 공간은 각각 O(n)이고 이후 한 구간의 합은 O(1)에 얻습니다. 중간 날짜의 기록이 바뀌면 그날부터 뒤쪽의 누적값도 영향을 받으므로 수정이 잦을 때는 유지 비용을 살펴야 합니다.
