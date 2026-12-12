---
{
  "id": "parquet-column-projection",
  "name": "Parquet 열 선택 읽기",
  "aliases": [
    "Parquet Column Projection",
    "열 투영"
  ],
  "tags": [
    "Parquet",
    "pandas"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "열 선택 읽기는 Parquet 파일을 불러오는 단계에서 결과에 필요한 열을 지정해 해당 열 중심으로 자료를 읽는 방법입니다.",
  "summary": "파일 한 행에 항목이 수십 개여도 집계에 필요한 항목은 몇 개뿐일 수 있습니다. 읽기 전에 필요한 열을 정하면 불필요한 값을 표로 만드는 비용을 덜 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-table"
    },
    {
      "type": "related",
      "id": "sql-select"
    },
    {
      "type": "related",
      "id": "csv-chunk-reader"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.read_parquet.html",
      "title": "pandas · read_parquet",
      "scope": "read_parquet의 columns로 입력 열 선택",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "지역별 반품률을 계산하려고 지역과 반품 여부만 읽었습니다. 취소 주문을 분모에서 빼려면 무엇을 더 확인해야 할까요?",
    "answer": "취소 여부를 판별하는 열이나 그 조건을 반영한 입력 파일이 필요합니다. 최종 결과에 표시되지 않아도 집계 대상을 정하는 열은 필요합니다."
  }
}
---

고객 상담 내역에는 날짜, 상담원, 소요 시간, 긴 상담 본문이 있습니다. 상담원별 평균 처리 시간만 구하는 보고서에 본문 전체를 메모리로 가져오면 값비싼 작업이 됩니다.

pandas의 read_parquet에 columns=['agent','minutes']를 넘기면 두 열을 지정해 읽을 수 있습니다. 모든 열을 담은 표를 만든 뒤 두 열만 남기는 방법은 이미 읽고 변환하는 비용을 치른 뒤입니다.

열 선택만으로 지난달 자료로 기간이 제한되지는 않습니다. 여러 달이 섞인 파일이라면 날짜로 거르는 조건도 준비하거나 계산에 날짜 열을 함께 가져와야 합니다.

파일 구조를 해석하는 정보나 인덱스도 필요할 수 있습니다. 열 개수가 반으로 줄었다고 실제 읽은 바이트까지 정확히 반이 된다고 예측할 수는 없습니다.
