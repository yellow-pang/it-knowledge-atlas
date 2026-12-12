---
{
  "id": "materialized-view",
  "name": "구체화 뷰",
  "aliases": [
    "Materialized View",
    "물리화 뷰",
    "실체화 뷰",
    "구체화된 뷰"
  ],
  "tags": [
    "REFRESH MATERIALIZED VIEW",
    "집계 결과"
  ],
  "domains": [
    "database"
  ],
  "definition": "구체화 뷰는 조회문의 정의와 함께 그 조회로 얻은 결과를 저장해 두고 다시 읽을 수 있게 하는 데이터베이스 객체입니다.",
  "summary": "어젯밤까지의 대출 통계는 미리 계산해서 보여 줄 수 있습니다. 오늘 들어온 대출까지 보여 주려면 마지막으로 언제 통계를 다시 계산했는지도 확인해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-view"
    },
    {
      "type": "compare",
      "id": "sql-view"
    },
    {
      "type": "related",
      "id": "sql-aggregate"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 39.3 Materialized Views",
      "url": "https://www.postgresql.org/docs/18/rules-materializedviews.html",
      "checked": "2026-12-12",
      "scope": "질의 결과의 저장과 최신성, 다시 계산하는 방식"
    },
    {
      "title": "PostgreSQL 18 · REFRESH MATERIALIZED VIEW",
      "url": "https://www.postgresql.org/docs/18/sql-refreshmaterializedview.html",
      "checked": "2026-12-12",
      "scope": "REFRESH MATERIALIZED VIEW로 기존 내용을 교체하는 동작"
    },
    {
      "title": "PostgreSQL 18 · CREATE MATERIALIZED VIEW",
      "url": "https://www.postgresql.org/docs/18/sql-creatematerializedview.html",
      "scope": "생성과 함께 결과를 저장하는 기본 동작과 WITH NO DATA 예외",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "PostgreSQL에서 대출이 40건일 때 전체 건수를 구체화 뷰에 저장했습니다. 세 건을 추가해 확정한 뒤 새 조회로 일반 뷰와 구체화 뷰를 읽습니다. 추가 갱신 전후에 각각 몇 건이며 실시간 안내에는 어느 쪽이 적합한가요?",
    "answer": "변경이 보이는 일반 뷰는 43건, 아직 갱신하지 않은 구체화 뷰는 40건입니다. 추가 변경 없이 갱신하면 둘 다 43건입니다. 조회 시점의 수치가 필요하면 일반 뷰로 원본에서 계산하는 편이 맞습니다."
  },
  "comparisonTable": {
    "caption": "대출 세 건을 확정한 뒤 조회한 건수",
    "columns": [
      "시점",
      "일반 뷰",
      "구체화 뷰"
    ],
    "rows": [
      [
        "확정 전",
        "40",
        "40"
      ],
      [
        "확정 후, 갱신 전",
        "43",
        "40"
      ],
      [
        "갱신 후",
        "43",
        "43"
      ]
    ]
  }
}
---

밤 10시에 대출 표 전체를 집계해 40건이라는 수를 얻었습니다. PostgreSQL에서 CREATE MATERIALIZED VIEW loan_stats AS SELECT COUNT(*) AS n FROM loan으로 만들면 계산한 한 행도 저장됩니다.

이후 여러 사람이 통계를 열면 저장된 결과를 읽습니다. 대출 이력이 많고 같은 합계를 자주 읽을수록 매번 전체 표를 집계하는 비용을 줄일 여지가 있습니다. 대신 결과를 담을 저장 공간이 듭니다.

다음 날 대출이 세 건 추가됐습니다. 원본 표에는 43건이 있지만 구체화 뷰에는 아직 40건이 있습니다. PostgreSQL에서는 원본의 변경만으로 이 결과가 자동 갱신되지 않습니다.

REFRESH MATERIALIZED VIEW loan_stats를 실행하면 질의를 다시 계산해 저장된 내용을 바꿉니다. 추가 변경이 없다면 이제 43건입니다. 어제 통계에는 집계 시점을 표시하고, 현재 대출 상태를 안내할 때는 갱신 전의 빈틈을 고려합니다.
