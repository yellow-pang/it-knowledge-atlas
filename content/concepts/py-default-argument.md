---
{
  "id": "py-default-argument",
  "name": "함수 기본값과 생략",
  "aliases": [
    "Default argument value",
    "파이썬 기본 인수"
  ],
  "tags": [
    "Python",
    "선택 인수"
  ],
  "domains": [
    "programming"
  ],
  "definition": "기본값은 함수를 호출할 때 특정 인수를 따로 주지 않으면 해당 매개변수에 사용하는 값입니다.",
  "summary": "파이썬은 함수 정의를 실행할 때 기본값 식을 계산합니다. 나중에 원래 식에 쓰인 변수에 새 값을 대입해도 앞서 저장된 값은 그대로일 수 있습니다.",
  "relations": [
    {
      "id": "py-keyword-argument",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Python 3 · More Control Flow Tools",
      "url": "https://docs.python.org/3/tutorial/controlflow.html",
      "checked": "2026-12-12",
      "scope": "기본 인수의 정의 시점 평가와 명시적 값의 우선 적용"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "rate가 3일 때 price(n, r=rate)를 정의해 n * r을 반환하게 했습니다. 이후 rate를 5로 바꾸면 price(4), price(4, 0), price(4, rate)는 각각 얼마인가요?",
    "answer": "12, 0, 20입니다. 첫 호출만 정의할 때의 3을 사용합니다. 나머지 호출은 각각 전달된 0과 5를 사용합니다."
  }
}
---

한 화면에 보여 줄 글 수를 limit = 20으로 정합니다. page 함수의 매개변수 size에 기본값 limit을 지정하고 받은 size를 그대로 반환하게 만듭니다.

함수를 정의한 뒤 limit = 50으로 설정을 바꾸고 page()를 호출합니다. 결과는 20입니다. 함수 정의 시점에 size의 기본값으로 정수 20이 이미 정해졌기 때문입니다. page(limit)처럼 호출 시점의 값을 넘기면 50을 얻습니다.

page(0)도 살펴봅시다. 값이 0이라도 호출자가 직접 인수를 주었으므로 결과는 0입니다. 양수만 받겠다는 검사가 필요하면 기본값 지정과 별개로 작성해야 합니다.
