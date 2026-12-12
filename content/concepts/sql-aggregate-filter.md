---
{
  "id": "sql-aggregate-filter",
  "name": "SQL 집계별 FILTER",
  "aliases": [
    "집계 필터",
    "FILTER WHERE",
    "Aggregate FILTER"
  ],
  "tags": [
    "조건별 집계",
    "COUNT",
    "HAVING"
  ],
  "domains": [
    "database"
  ],
  "definition": "SQL의 FILTER는 같은 그룹을 집계하면서 특정 집계 함수에 들어갈 행만 따로 선택하는 조건입니다.",
  "summary": "전체 신청 건수와 승인 건수를 함께 보여 주려면 전체를 세는 함수는 그대로 두고 승인 건수에만 조건을 붙입니다. 쿼리 전체의 WHERE에서 다른 상태를 먼저 지우면 분모도 줄어듭니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-aggregate"
    },
    {
      "type": "related",
      "id": "sql-case"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 2.7 Aggregate Functions",
      "url": "https://www.postgresql.org/docs/18/tutorial-agg.html",
      "checked": "2026-12-12",
      "scope": "WHERE와 HAVING의 적용 범위, 집계별 FILTER의 입력 행 선택"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "신청 네 건 중 승인 두 건, 대기 두 건입니다. 전체 건수와 승인 건수를 함께 셀 때 승인 조건을 쿼리의 WHERE에 넣으면 각 결과가 몇 건일까요? 승인 건수를 세는 함수에만 FILTER를 붙이면 어떻게 달라질까요?",
    "answer": "WHERE로 거르면 두 집계 모두 승인된 두 건만 보므로 2건과 2건입니다. 승인 집계에만 FILTER를 붙이면 전체는 4건, 승인은 2건입니다."
  },
  "comparisonTable": {
    "caption": "조건이 적용되는 범위",
    "columns": [
      "조건",
      "적용 대상"
    ],
    "rows": [
      [
        "WHERE",
        "그룹을 만들기 전의 행"
      ],
      [
        "FILTER",
        "조건을 붙인 집계의 입력 행"
      ],
      [
        "HAVING",
        "그룹별 계산을 거친 결과"
      ]
    ]
  }
}
---

도서관별로 전체 예약과 취소 예약을 나란히 표시합니다. A관은 예약 다섯 건 중 두 건이 취소됐고 B관은 세 건 모두 유효합니다. 취소 여부를 cancelled라는 참·거짓 값으로 기록합니다.

도서관으로 그룹을 나눠 COUNT(*)와 COUNT(*) FILTER (WHERE cancelled)를 계산합니다. 첫 번째 함수는 각 그룹의 모든 행을 세고 두 번째 함수는 취소한 행만 셉니다.

A관은 전체 5건과 취소 2건, B관은 전체 3건과 취소 0건입니다. B관에도 예약 행이 있으므로 취소 건수가 0이어도 그룹은 남아 있습니다.

쿼리 전체에 WHERE cancelled를 쓰면 그룹을 만들기 전에 유효한 예약이 빠집니다. A관의 전체가 두 건으로 줄고 B관은 사라집니다. 처음처럼 WHERE를 빼고 취소 건수를 세는 집계 함수에만 FILTER를 붙여 봅시다. 여기에 HAVING COUNT(*) >= 4를 쓰면 전체 예약이 네 건 이상인 A관만 남습니다.
