---
{
  "id": "py-comprehension",
  "name": "조건을 담은 리스트 컴프리헨션",
  "aliases": [
    "List comprehension",
    "리스트 내포"
  ],
  "tags": [
    "Python",
    "리스트 변환"
  ],
  "domains": [
    "programming"
  ],
  "definition": "리스트 컴프리헨션은 순회할 대상과 선택할 조건, 결과에 넣을 식을 대괄호 안에 적어 새 리스트를 만드는 문법입니다.",
  "summary": "파이썬에서는 식이 앞에 보이지만 먼저 항목을 꺼내 조건을 확인합니다. 조건을 통과한 항목에서만 결과식을 계산합니다.",
  "relations": [
    {
      "id": "for-loop-range",
      "type": "prerequisite"
    },
    {
      "id": "conditional-branch",
      "type": "prerequisite"
    },
    {
      "id": "py-list-growth",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Data Structures",
      "url": "https://docs.python.org/3/tutorial/datastructures.html",
      "checked": "2026-12-12",
      "scope": "리스트 컴프리헨션의 출력 표현식과 for·if 절"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "[n * 2 for n in [1, 3, 4] if n < 4]의 결과가 무엇인가요? 결과에 4 이상을 넣지 않으려면 조건을 어떻게 바꿀 수 있나요?",
    "answer": "[2, 6]입니다. 검사 대상은 곱하기 전의 n입니다. n * 2 < 4를 조건으로 쓰면 결과가 [2]로 줄어듭니다."
  }
}
---

포장할 상품 수가 [3, 0, 5, 0]입니다. 재고가 있는 상품만 두 개씩 묶어 판매할 때 나오는 완성 묶음 수를 알고 싶습니다.

[n // 2 for n in counts if n > 0]에서 n은 순서대로 3, 0, 5, 0이 됩니다. 두 0은 조건에서 빠집니다. 남은 값으로 정수 몫을 계산하면 [1, 2]입니다. 처음 목록의 길이는 그대로 4입니다.

상품이 한 개 남았다면 조건은 통과해도 묶음 수는 0입니다. 결과 목록에 0을 넣지 않으려면 조건을 n >= 2로 바꿉니다. 입력을 검사하는 조건과 출력에서 원하는 조건이 일치하는지 점검할 필요가 있습니다.
