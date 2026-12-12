---
{
  "id": "sql-cube",
  "name": "모든 집계 조합을 만드는 CUBE",
  "aliases": [
    "CUBE"
  ],
  "tags": [
    "다차원 집계",
    "부분집합"
  ],
  "domains": [
    "database"
  ],
  "definition": "CUBE는 지정한 집계 기준들을 남기거나 빼는 모든 조합으로 그룹을 만들어 집계합니다.",
  "summary": "지역별 매출과 제품별 매출을 같은 비중으로 다루려면 양쪽 방향의 소계가 모두 필요합니다. 조합 수와 실제 출력 행 수는 다릅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-grouping-sets"
    },
    {
      "type": "compare",
      "id": "sql-rollup"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/queries-table-expressions.html#QUERIES-GROUPING-SETS",
      "title": "PostgreSQL 18 · GROUPING SETS, CUBE, ROLLUP",
      "scope": "기준들의 모든 부분집합을 사용한 집계와 빈 조합",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "제품과 색상 두 기준이 있고 제품 두 가지마다 색상 세 가지가 모두 판매됐습니다. CUBE의 집계 방식 수와 출력 행 수는 얼마인가요?",
    "answer": "방식은 네 가지입니다. 상세 6행, 제품별 2행, 색상별 3행, 전체 1행이므로 총 12행입니다."
  },
  "comparisonTable": {
    "caption": "시간대와 기기를 남기는 조합",
    "columns": [
      "기준",
      "행 수",
      "모바일만의 소계 포함"
    ],
    "rows": [
      [
        "시간대와 기기",
        "3",
        "아니요"
      ],
      [
        "시간대",
        "2",
        "아니요"
      ],
      [
        "기기",
        "2",
        "예"
      ],
      [
        "전체",
        "1",
        "아니요"
      ]
    ]
  }
}
---

온라인 강의 수강자가 오전 모바일 8명, 오전 PC 4명, 오후 모바일 3명입니다. 각 사람은 한 항목에만 들어갑니다. 오후 PC 자료는 한 건도 없습니다.

GROUP BY CUBE(slot, device)로 합산하면 두 기준 모두 사용, 시간대만 사용, 기기만 사용, 둘 다 제외의 네 방식이 생깁니다. 두 열을 각각 넣거나 빼는 두 선택에서 2×2가 나옵니다.

상세 세 행에 오전과 오후 소계 두 행, 모바일과 PC 소계 두 행, 전체 한 행을 더하면 여덟 행입니다. 존재하지 않던 오후 PC 조합을 0명으로 새로 만들어 주지는 않습니다.

여기에 지역 열 하나를 더하면 집계 방식은 여덟 가지가 됩니다. 지역별 소계가 필요 없다면 필요한 조합만 직접 적어 결과를 줄일 수 있습니다.
