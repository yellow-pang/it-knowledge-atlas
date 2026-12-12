---
{
  "id": "json-flattening",
  "name": "중첩 JSON을 열로 펼치기",
  "aliases": [
    "JSON Normalization",
    "json_normalize"
  ],
  "tags": [
    "JSON",
    "중첩 데이터"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "JSON 펼치기는 객체 안쪽에 있는 속성을 경로로 구별해 한 표의 열로 옮기는 변환입니다.",
  "summary": "구매자 이름과 수령인 이름처럼 끝에 붙은 속성명이 같아도 상위 경로를 포함하면 구별할 수 있습니다. 목록을 어느 단위로 나눌지는 따로 정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "json-lines"
    },
    {
      "type": "related",
      "id": "entity-attribute"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.json_normalize.html",
      "title": "pandas · json_normalize",
      "scope": "json_normalize의 중첩 필드 경로와 sep 및 record_path 지정",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "간호 기록에서 측정 장비와 담당 부서에 각각 id가 있습니다. 두 값을 하나의 id 열에 모으면 어떤 정보가 사라질까요?",
    "answer": "식별자가 가리키는 대상이 모호해집니다. 장비 경로와 부서 경로를 이름에 포함한 별도 열로 유지해야 각 기준표와 올바르게 연결할 수 있습니다."
  }
}
---

주문 한 건에 buyer라는 객체와 receiver라는 객체가 있고 각각 name이라는 속성이 있습니다. 안쪽 속성명만 꺼내면 이름 두 개 중 누가 결제했고 누가 받을지 알기 어렵습니다.

pandas의 json_normalize에 주문 객체들을 넘기면 기본 구분자인 점이 경로에 들어갑니다. buyer.name과 receiver.name이라는 두 열을 얻어 한 행 안에서 역할을 구분할 수 있습니다.

원자료에 처음부터 buyer.name이라는 열도 있다면 펼친 이름과 겹칩니다. 기존 속성명에 없는 구분자를 sep로 정하거나 변환 전에 열 이름을 바꾸는 방법을 검토합니다.

주문 안에 상품 목록도 있을 수 있습니다. 상품별로 한 행을 만들 계획이면 record_path로 그 목록을 지정하고 주문 번호는 함께 남길 상위 정보로 선택합니다.
