---
{
  "id": "py-lambda",
  "name": "람다 식으로 함수 전달하기",
  "aliases": [
    "Python lambda",
    "익명 함수"
  ],
  "tags": [
    "Python",
    "함수 객체"
  ],
  "domains": [
    "programming"
  ],
  "definition": "람다 식은 이름을 따로 선언하지 않고 매개변수와 결과 식으로 함수를 만드는 표현입니다.",
  "summary": "함수를 인수로 받는 곳에서는 계산한 값과 계산 방법을 구별해야 합니다. 파이썬의 lambda로 짧은 규칙을 만들어 넘기면 상대가 필요한 시점에 호출합니다.",
  "relations": [
    {
      "id": "function-parameters-return",
      "type": "prerequisite"
    },
    {
      "id": "py-sort-key",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · More Control Flow Tools",
      "url": "https://docs.python.org/3/tutorial/controlflow.html",
      "checked": "2026-12-12",
      "scope": "lambda 표현식의 한 식 제약과 정렬 키로 함수 전달"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "transform = lambda x: x * 3입니다. transform을 다른 함수에 전달하는 것과 transform(4)를 전달하는 것의 차이는 무엇인가요?",
    "answer": "transform은 입력을 세 배로 만드는 함수 자체입니다. transform(4)는 이미 계산된 정수 12이므로 다른 입력에 다시 적용할 수 없습니다."
  }
}
---

점수표가 [("지우", 80), ("가현", 95), ("민", 70)]입니다. 이름이 앞에 있지만 점수 순서로 정렬할 계획입니다. 각 짝에서 두 번째 값만 읽는 함수를 생각합니다.

lambda row: row[1]에서 row는 짝 하나이고 콜론 뒤 식이 호출 결과입니다. sorted(rows, key=lambda row: row[1])을 실행하면 기준값이 80, 95, 70이어서 민, 지우, 가현 순으로 나옵니다.

함수를 미리 호출해 정수 80을 key로 주면 정렬할 때 다른 행의 점수를 계산할 수 없습니다. 기준을 구하는 데 여러 문장이 필요하다면 이름을 붙인 일반 함수를 만들어 key에 전달할 수도 있습니다.
