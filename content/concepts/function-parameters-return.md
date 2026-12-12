---
{
  "id": "function-parameters-return",
  "name": "함수의 매개변수와 반환값",
  "aliases": [
    "매개변수",
    "인수와 매개변수",
    "반환값",
    "Function Parameter"
  ],
  "tags": [
    "Python",
    "함수 호출",
    "return",
    "None",
    "print",
    "정보처리기사 학습",
    "프로그래밍기능사 학습",
    "정보처리기능사 학습"
  ],
  "domains": [
    "programming"
  ],
  "definition": "함수는 호출할 때 건넨 값인 인수를 매개변수라는 이름으로 받아 작업을 수행하고 결과를 호출한 곳으로 돌려줄 수 있는 코드 단위입니다.",
  "summary": "계산한 값을 화면에 출력하는 일과 호출한 코드가 그 값을 받는 일은 서로 다릅니다. 다음 계산에서 결과를 쓰려면 어떤 값이 반환되는지 확인해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "variable-assignment"
    },
    {
      "type": "related",
      "id": "unit-test"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3.14 · 4. Defining Functions",
      "url": "https://docs.python.org/3.14/tutorial/controlflow.html",
      "checked": "2026-12-12",
      "scope": "함수 정의와 호출, 인수의 전달, return과 반환값이 생략될 때의 None"
    },
    {
      "title": "Python 3 · 7.2 Assignment statements",
      "url": "https://docs.python.org/3/reference/simple_stmts.html",
      "checked": "2026-12-12",
      "scope": "오른쪽 식을 평가한 뒤 이름을 결과에 연결하는 순서"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명·예시·회상 문답을 작성하고 공식 문서와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "파이썬에서 def twice(x): print(x * 2)로 정의하고 result = twice(4)를 실행합니다. 화면과 result에는 각각 무엇이 남을까요? result에 정수 8을 담으려면 어떻게 고치면 될까요?",
    "answer": "화면에는 8이 출력되고 result는 None입니다. 함수 본문을 return x * 2로 바꾸면 호출한 곳으로 8을 돌려줍니다. 이때 함수 안에서는 8을 출력하지 않습니다."
  }
}
---

한 장 가격과 장수를 입력받아 입장료를 계산합니다. 파이썬에서는 짧은 함수를 한 줄로 def fee(price, count): return price * count처럼 정의할 수 있습니다. def 뒤의 fee가 함수 이름이고 괄호 안의 price와 count는 매개변수입니다.

amount = fee(3000, 2)를 실행하면 첫 번째 인수 3000이 price에, 두 번째 인수 2가 count에 대응합니다. 함수 안에서 두 수를 곱한 뒤 return으로 6000을 돌려주면 amount가 그 값을 가리킵니다.

이제 amount에서 할인액 500을 빼면 5500입니다. 다음 계산에 쓸 수 있는 것은 함수가 정수를 돌려주었기 때문입니다.

만약 함수에서 print(price * count)로 값만 화면에 보여 주고 마지막까지 return을 생략하면 어떨까요? 파이썬은 이 경우 None을 돌려줍니다. 화면에는 6000이 보여도 amount에서 500을 빼려고 하면 오류가 납니다.
