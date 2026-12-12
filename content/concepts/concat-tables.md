---
{
  "id": "concat-tables",
  "name": "공통 열을 맞춰 표 이어 붙이기",
  "aliases": [
    "pandas.concat",
    "표 연결"
  ],
  "tags": [
    "pandas",
    "스키마"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "세로 연결은 여러 표에서 같은 이름의 열끼리 맞춰 각 표의 행을 차례로 이어 붙이는 연산입니다.",
  "summary": "지역별 파일의 열 순서가 달라도 이름이 같으면 맞춰 넣을 수 있습니다. 이름이 달라진 경우에는 같은 의미의 열이 둘로 갈라질 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "dataframe-selection"
    },
    {
      "type": "compare",
      "id": "sql-union"
    },
    {
      "type": "related",
      "id": "pandas-index-alignment"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.concat.html",
      "title": "pandas · concat",
      "scope": "concat의 axis와 join 및 ignore_index가 다른 축에 미치는 영향",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "지난달 파일 마지막 날이 이번 달 파일에도 들어 있습니다. concat에서 행 번호를 새로 매기면 겹친 판매도 하나로 합쳐질까요?",
    "answer": "번호를 새로 매겨도 두 행은 그대로 남습니다. 거래 번호와 기간을 대조해 중복 수집 여부를 확인하고 판단한 기준대로 처리합니다."
  }
}
---

서울점 파일의 열은 상품과 수량이고 부산점 파일의 열은 수량, 상품, 쿠폰입니다. 두 점포에서 한 건씩 판매했습니다. 부산점에서만 쿠폰 적용 여부를 기록합니다.

pandas의 concat으로 두 표를 기본 방향으로 연결하면 상품, 수량, 쿠폰 세 열에 두 행이 생깁니다. 서울점에 없던 쿠폰 값은 결측입니다. 열의 위치가 뒤바뀌어도 이름으로 맞춥니다.

join='inner'로 양쪽이 공유하는 열만 남기면 부산점의 쿠폰 정보까지 사라집니다. 반대로 쿠폰과 할인권이 같은 뜻인데 이름만 다르면 기본 연결에서 별도 열로 남습니다.

각 파일의 인덱스가 모두 0으로 시작한다면 ignore_index=True로 행 번호를 새로 붙일 수 있습니다. 다만 판매점 정보는 원래 행 번호로 복원할 수 없으므로 연결 전에 출처 열을 남깁니다.
