---
{
  "id": "duckdb-union-by-name",
  "name": "열 이름으로 맞추는 UNION BY NAME",
  "aliases": [
    "UNION BY NAME",
    "UNION ALL BY NAME"
  ],
  "tags": [
    "DuckDB",
    "스키마 변경"
  ],
  "domains": [
    "database"
  ],
  "definition": "DuckDB의 UNION BY NAME은 여러 조회 결과에서 같은 이름의 열을 찾아 세로로 합치고 한쪽에 없는 열에는 NULL을 채우는 집합 연산입니다.",
  "summary": "열 순서가 뒤바뀌거나 어떤 달에만 열이 늘어난 자료를 합칠 때 유용합니다. 같은 이름이 같은 의미인지와 반복 행을 보존할지도 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-union"
    },
    {
      "type": "related",
      "id": "concat-tables"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://duckdb.org/docs/stable/sql/query_syntax/setops",
      "title": "DuckDB · sql/query_syntax/setops",
      "scope": "위치 및 이름 기준 집합 연산과 누락 열의 NULL 처리 및 ALL의 중복 보존",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "매출 열 이름이 amount에서 sales로 바뀌었습니다. 이름 기준으로 합치기만 하면 금액이 한 열에 모일까요?",
    "answer": "서로 다른 두 이름이라 별도의 열이 생깁니다. 같은 단위와 의미임을 확인한 뒤 두 조회에서 같은 별칭을 사용해야 합니다."
  },
  "comparisonTable": {
    "caption": "두 결과를 세로로 합칠 때의 기준",
    "columns": [
      "연산",
      "대응 방식",
      "동일 행"
    ],
    "rows": [
      [
        "UNION ALL",
        "열의 위치",
        "보존"
      ],
      [
        "UNION BY NAME",
        "열 이름",
        "중복 제거"
      ],
      [
        "UNION ALL BY NAME",
        "열 이름",
        "보존"
      ]
    ]
  }
}
---

전월 표의 열은 상품 번호 id와 판매 수량 qty입니다. 이달 표에서는 qty가 먼저 오고 id가 뒤로 이동했으며 점포를 나타내는 shop도 추가됐습니다.

일반적인 UNION은 열을 위치로 대응시키고 두 조회의 열 수가 같아야 합니다. 열 수만 억지로 맞춰도 번호와 수량이 둘 다 정수라면 서로 다른 뜻의 값이 같은 열에 들어갈 수 있습니다.

DuckDB에서 UNION ALL BY NAME을 쓰면 이름이 같은 id와 qty가 대응하고 전월의 shop은 NULL입니다. ALL을 빼면 모든 출력 열이 같은 중복 행은 한 번만 남습니다.

전월과 이달의 열 이름이 둘 다 qty여도 한쪽이 상자 수이고 다른 쪽이 낱개 수라면 그대로 더할 수 없습니다. 단위를 맞추고 이름이 달라진 열은 별칭으로 통일한 다음 합칩니다.
