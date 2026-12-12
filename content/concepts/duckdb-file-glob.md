---
{
  "id": "duckdb-file-glob",
  "name": "DuckDB에서 파일 묶음 읽기",
  "aliases": [
    "DuckDB File Globbing",
    "파일 패턴 조회"
  ],
  "tags": [
    "DuckDB",
    "파일 분석"
  ],
  "domains": [
    "database"
  ],
  "definition": "DuckDB의 파일 패턴 조회는 경로의 일부를 여러 이름과 대응하는 기호로 두어 선택된 파일들을 한 표처럼 읽는 방법입니다.",
  "summary": "매일 같은 형태의 매출 파일이 생기면 파일마다 조회문을 새로 쓸 필요가 줄어듭니다. 어떤 파일까지 포함할지 경계를 정해 중복 집계를 방지합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-select"
    },
    {
      "type": "related",
      "id": "parquet-column-projection"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://duckdb.org/docs/stable/data/multiple_files/overview.html",
      "title": "DuckDB · data/multiple_files/overview",
      "scope": "여러 파일을 읽는 경로 패턴과 명시적 목록 및 filename 가상 열",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 폴더에 거래 파일과 이를 요약한 월말 합계 파일이 모두 있습니다. 모든 CSV를 읽어 금액을 더하면 왜 위험할까요?",
    "answer": "원본 거래와 이미 더한 합계가 함께 들어갈 수 있습니다. 거래 파일만 선택하는 경로 규칙을 정하고 경로별 행 수로 실제 입력을 확인합니다."
  }
}
---

매일 report 폴더에 day01.csv, day02.csv처럼 매출 파일을 저장합니다. 두 파일의 amount 열만 합치려면 DuckDB에서 read_csv('report/day*.csv')를 FROM 뒤에 두고 합계를 구할 수 있습니다.

별표는 이름의 여러 문자와 대응합니다. 같은 폴더에 day01-copy.csv가 남아 있다면 의도와 달리 이 사본까지 들어옵니다. 원본 두 파일의 매출이 각각 10과 20이면 첫 파일의 사본 때문에 결과는 40이 됩니다.

filename=true 옵션으로 파일 이름 열을 포함한 뒤 원본 경로별 건수를 집계해 어떤 경로가 포함됐는지 확인합니다. 특정 기간의 확정 자료만 써야 한다면 파일 경로를 명시한 목록을 넘기는 방법도 있습니다.

같은 패턴으로 다음 날 다시 조회하면 새로 도착한 파일이 포함될 수 있습니다. 보고서를 재현해야 한다면 사용한 파일 목록과 버전을 함께 기록합니다.
