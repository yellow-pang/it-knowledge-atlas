---
{
  "id": "list-explode",
  "name": "목록 원소를 여러 행으로 펼치기",
  "aliases": [
    "DataFrame.explode",
    "목록 전개"
  ],
  "tags": [
    "행 변환",
    "pandas"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "목록 전개는 한 칸의 원소마다 새 행을 만들고 같은 행의 나머지 값을 반복해서 붙이는 변환입니다.",
  "summary": "문서에 달린 태그를 따로 세려면 문서 한 행을 태그별 여러 행으로 펼칠 수 있습니다. 이 과정에서 같이 복사된 문서 조회 수를 중복으로 더하기 쉽습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "json-flattening"
    },
    {
      "type": "related",
      "id": "relationship-cardinality"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.DataFrame.explode.html",
      "title": "pandas · DataFrame.explode",
      "scope": "explode의 인덱스 복제와 빈 목록 처리 및 여러 열의 길이 조건",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "한 주문에 상품 두 개의 이름과 수량 값 세 개가 있습니다. 두 열을 한꺼번에 대응시켜 펼쳐도 될까요?",
    "answer": "같은 행에서 두 목록의 길이가 달라 어느 상품에 수량을 붙일지 정할 수 없습니다. 여러 열을 함께 펼치려면 원소 수와 대응 순서를 확인해야 합니다."
  },
  "comparisonTable": {
    "caption": "두 문서의 태그 목록을 펼친 뒤",
    "columns": [
      "문서",
      "태그",
      "조회 수"
    ],
    "rows": [
      [
        "A",
        "데이터",
        "30"
      ],
      [
        "A",
        "지도",
        "30"
      ],
      [
        "B",
        "결측",
        "10"
      ]
    ]
  }
}
---

문서 A에는 데이터와 지도라는 태그가 있고 조회 수는 30입니다. 문서 B는 태그가 없고 조회 수는 10입니다. 한 행에 태그 목록 하나씩 담긴 표에서 출발합니다.

pandas의 explode로 태그 열을 펼치면 A는 두 행이 되고 각 행에 30이 붙습니다. 빈 목록이 들어 있던 B도 태그가 결측인 행 하나로 남습니다.

이 표에서 조회 수를 합치면 70이 나옵니다. 문서별로 한 번만 셌을 때의 40과 다릅니다. 태그별 노출을 계산할 때와 문서 전체 조회 수를 보고할 때 사용할 표를 구분해야 합니다.

원래 인덱스도 기본적으로 반복되므로 새 행마다 유일해야 하는 번호로 바로 쓰기 어렵습니다. 원본 문서 번호는 따로 남겨 어떤 문서에서 나온 태그인지 추적합니다.
