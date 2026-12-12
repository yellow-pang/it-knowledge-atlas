---
{
  "id": "py-dict-items",
  "name": "사전 항목 순회와 뷰",
  "aliases": [
    "dict.items",
    "딕셔너리 뷰"
  ],
  "tags": [
    "Python",
    "반복 처리"
  ],
  "domains": [
    "programming"
  ],
  "definition": "사전 뷰는 사전의 키나 값 또는 둘을 짝지은 항목을 원본의 현재 상태에 맞춰 보여 주는 객체입니다.",
  "summary": "items()로 받은 뷰는 사전과 연결돼 있습니다. 지금 보이는 항목을 나중에도 그대로 비교하려면 별도로 모아 두어야 합니다.",
  "relations": [
    {
      "id": "py-unpack",
      "type": "prerequisite"
    },
    {
      "id": "py-dict-get",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Built-in Types",
      "url": "https://docs.python.org/3/library/stdtypes.html",
      "checked": "2026-12-12",
      "scope": "사전 뷰의 동적 반영과 반복 중 항목 추가·삭제 주의"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "사전의 items() 뷰와 그 뷰를 리스트로 만든 결과를 받아 둔 뒤 사전에 새 지점을 등록했습니다. 어느 쪽에서 새 지점을 볼 수 있나요?",
    "answer": "뷰를 다시 순회하면 새 지점이 보입니다. 앞서 만든 리스트에는 그때 모은 항목만 있으므로 나중에 추가된 지점은 들어 있지 않습니다."
  }
}
---

창고의 보유량이 stock = {"컵": 3}입니다. view = stock.items()로 항목을 보는 창을 만들고 before = list(view)로 당시의 짝을 따로 보관합니다.

이후 stock["컵"] = 2를 실행하고 "접시"도 4개 등록합니다. list(view)를 다시 구하면 컵 2개와 접시 4개가 보입니다. before에는 정수 3과 짝지은 컵만 남습니다. 이 예의 수량은 바뀌지 않는 정수입니다.

for name, count in stock.items()처럼 각 짝을 두 이름으로 받아 출력할 수 있습니다. 순회 도중 사전의 키를 추가하거나 삭제하면 오류가 나거나 일부를 놓칠 수 있습니다. 지울 키부터 별도 목록으로 모은 뒤 삭제합니다.
