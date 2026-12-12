---
{
  "id": "hive-partitioning",
  "name": "경로에 값을 넣는 Hive 파티셔닝",
  "aliases": [
    "Hive Partitioning",
    "하이브 파티션"
  ],
  "tags": [
    "DuckDB",
    "Parquet"
  ],
  "domains": [
    "database"
  ],
  "definition": "Hive 파티셔닝은 열 이름과 값을 폴더 경로에 표시하여 같은 값의 자료를 모아 저장하고 조회할 파일을 좁힐 수 있게 하는 배치 방식입니다.",
  "summary": "매번 연도와 월을 지정해 분석한다면 파일을 읽기 전에 대상 폴더부터 고를 수 있습니다. 파일 안에서 필요한 열만 고르는 작업과 함께 사용할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "duckdb-file-glob"
    },
    {
      "type": "related",
      "id": "parquet-column-projection"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://duckdb.org/docs/stable/data/partitioning/hive_partitioning",
      "title": "DuckDB · data/partitioning/hive_partitioning",
      "scope": "DuckDB가 키와 값 형식의 폴더를 분할 열로 읽고 필터에 따라 파일을 제외하는 방식",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "지역별 폴더에서 특정 지역의 상품명만 조회합니다. 폴더 선택과 열 선택이 각각 줄이는 대상은 무엇인가요?",
    "answer": "지역 조건은 다른 지역의 파일을 제외할 수 있게 하고, 상품명 열 선택은 남은 파일에서 읽을 열의 범위를 줄입니다. 두 선택은 함께 적용할 수 있습니다."
  }
}
---

주문 파일이 orders/year=2026/month=3과 orders/year=2026/month=4 아래에 나뉘어 있습니다. 경로의 등호 왼쪽은 열 이름이고 오른쪽은 해당 폴더가 나타내는 값입니다.

DuckDB가 이 경로를 Hive 형식으로 읽으면 파일 안에 같은 열을 반복하지 않아도 year와 month를 조회 조건에 쓸 수 있습니다. 2026년 3월로 제한하면 경로만으로 4월 파일을 제외할 수 있습니다.

상품 가격이 5만원 이상이라는 조건은 이 경로만으로 판정할 수 없습니다. 어떤 열로 폴더를 나누는지에 따라 파일을 미리 거르는 데 쓸 수 있는 질문이 달라집니다.

늦게 도착한 3월 주문을 4월 폴더에 넣었다면 폴더 날짜가 주문 기준인지 도착 기준인지 확인합니다. 잘못된 기준으로 폴더를 제외하면 필요한 주문도 빠집니다.
