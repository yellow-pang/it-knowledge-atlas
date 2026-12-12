---
{
  "id": "py-raise",
  "name": "예외를 통한 계약 위반 전달",
  "aliases": [
    "Python raise",
    "예외 발생"
  ],
  "tags": [
    "Python",
    "입력 조건"
  ],
  "domains": [
    "programming"
  ],
  "definition": "raise는 현재 작업을 정상적으로 계속할 수 없다는 사실을 예외로 알리는 파이썬 문장입니다.",
  "summary": "자료형이 맞더라도 업무 조건을 위반할 수 있습니다. 값을 검증하는 함수와 실패했을 때 사용자에게 어떻게 알릴지 결정하는 부분을 분리해 봅니다.",
  "relations": [
    {
      "id": "py-except",
      "type": "prerequisite"
    },
    {
      "id": "function-parameters-return",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · Errors and Exceptions",
      "url": "https://docs.python.org/3/tutorial/errors.html",
      "checked": "2026-12-12",
      "scope": "raise로 예외를 발생시키고 호출자에게 전파하는 방법"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "좌석을 1~4개만 고를 수 있습니다. 입력 \"5\"를 정수로 바꾸는 작업과 수량이 잘못됐다고 알리는 작업은 각각 어디에서 일어나나요?",
    "answer": "int(\"5\")는 정수 5를 만듭니다. 이후 함수에서 허용 범위를 검사해 벗어난 경우 raise로 예외를 알립니다. 호출자는 이 예외를 처리할 수 있습니다."
  }
}
---

대출 기간을 정하는 함수는 양의 정수만 받기로 했습니다. "0"을 int로 바꾸는 작업은 성공하지만 0일 대출은 허용하지 않습니다.

함수 안에서 days <= 0이면 raise ValueError("대출 기간은 양수여야 합니다")를 실행합니다. 이 경우 반납일을 계산하는 다음 문장까지 진행하지 않습니다. 함수가 직접 처리하지 않으면 예외가 호출한 쪽으로 전달됩니다.

웹 화면을 만드는 쪽에서는 이 예외를 받아 안내 문구를 보여 줄 수 있습니다. 일괄 처리에서는 같은 함수로 자료를 검사하고 문제가 있는 행의 번호를 기록할 수 있습니다. 실패를 임의의 날짜로 돌려줬다면 정상 날짜와 구분하기 어려웠을 것입니다.
