---
{
  "id": "merge-indicator",
  "name": "결합 결과의 출처 표시",
  "aliases": [
    "Merge Indicator",
    "_merge"
  ],
  "tags": [
    "pandas",
    "누락 검사"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "결합 출처 표시는 두 표를 연결한 각 행이 왼쪽에만 있었는지, 오른쪽에만 있었는지, 양쪽에 모두 있었는지 기록하는 기능입니다.",
  "summary": "정산 내역과 입금 내역을 비교할 때 일치한 건만 남기면 조사해야 할 미입금이나 미등록 입금이 사라집니다. 양쪽 차이를 함께 남겨 분류합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "merge-cardinality"
    },
    {
      "type": "related",
      "id": "sql-except"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.merge.html",
      "title": "pandas · merge",
      "scope": "외부 결합과 indicator가 만드는 세 출처 범주 및 결측 키 간 결합",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "제품 명부를 왼쪽에 두고 왼쪽 결합을 했습니다. right_only가 0건이면 판매 기록의 모든 제품이 명부에 있다고 결론 내려도 될까요?",
    "answer": "왼쪽 결합은 오른쪽에만 있는 행을 제외합니다. 외부 결합으로 바꾸거나 판매 기록을 왼쪽에 두고 짝이 없는 기록을 셉니다."
  },
  "comparisonTable": {
    "caption": "정산과 입금 번호를 모두 남긴 결과",
    "columns": [
      "번호",
      "_merge",
      "조사할 내용"
    ],
    "rows": [
      [
        "1",
        "left_only",
        "입금 누락 여부"
      ],
      [
        "2",
        "both",
        "금액 일치 여부"
      ],
      [
        "3",
        "right_only",
        "정산 번호 확인"
      ]
    ]
  }
}
---

정산 대상 번호는 1, 2이고 은행에서 받은 입금 번호는 2, 3입니다. 번호가 같은 행만 결합하면 2번 하나만 남아 미입금 1번과 출처를 모르는 입금 3번을 확인하기 어렵습니다.

정산표를 왼쪽에 놓고 pandas의 merge에 how='outer'와 indicator=True를 지정하면 _merge 열이 생깁니다. 1번은 left_only, 2번은 both, 3번은 right_only입니다.

both가 의미하는 것은 지정한 키가 양쪽에 있었다는 점입니다. 번호만으로 연결했다면 정산액과 실제 입금액이 다른 2번도 both입니다. 금액 차이를 따로 계산합니다.

또한 pandas에서는 양쪽 키가 모두 결측인 행도 서로 대응할 수 있습니다. 번호 미상인 기록끼리 임의로 묶이지 않도록 결합 전에 분리합니다.
