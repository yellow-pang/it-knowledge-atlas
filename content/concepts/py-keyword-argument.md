---
{
  "id": "py-keyword-argument",
  "name": "위치 인수와 키워드 인수",
  "aliases": [
    "Keyword argument",
    "Positional argument"
  ],
  "tags": [
    "Python",
    "함수 호출"
  ],
  "domains": [
    "programming"
  ],
  "definition": "위치 인수는 호출할 때 적은 순서로 매개변수에 연결되고 키워드 인수는 매개변수의 이름을 지정해 전달됩니다.",
  "summary": "같은 자료형의 값이 연달아 나오면 순서를 바꿔도 형식 오류가 나지 않아 실수를 발견하기 어렵습니다. 이름이 있는 호출과 함수 정의를 함께 읽어 봅니다.",
  "relations": [
    {
      "id": "function-parameters-return",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · More Control Flow Tools",
      "url": "https://docs.python.org/3/tutorial/controlflow.html",
      "checked": "2026-12-12",
      "scope": "일반 매개변수에 값을 전달하는 순서와 중복 전달 제한"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "일반 매개변수를 가진 move(x, y)를 move(y=2, x=5)와 move(2, y=5)로 호출합니다. 각 좌표는 무엇이며 move(2, x=5)는 왜 문제가 되나요?",
    "answer": "차례대로 (5, 2), (2, 5)입니다. 마지막 호출은 첫 위치로 x에 2를 준 뒤 같은 x에 또 값을 배정합니다."
  }
}
---

행사 좌석표를 출력하는 함수의 매개변수가 show(row, seat)입니다. 두 매개변수 모두 위치와 키워드 방식의 전달을 허용합니다.

show(3, 8)은 3열 8번입니다. show(8, 3)은 정수 두 개를 받는다는 점은 같지만 8열 3번으로 달라집니다. show(seat=8, row=3)은 인수를 적은 순서가 바뀌어도 이름으로 연결되므로 처음과 같습니다.

show(3, row=8)은 첫 번째 위치 인수로 row를 정한 다음 같은 매개변수에 다시 8을 주고 있어 TypeError가 납니다. 두 번째 자리를 지정하려면 show(3, seat=8)로 씁니다.
