---
{
  "id": "java-exact-multiply",
  "name": "곱셈의 정수 범위 검사",
  "aliases": [
    "Math.multiplyExact",
    "자바 정수 오버플로 검사"
  ],
  "tags": [
    "Java",
    "정수 연산"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Math.multiplyExact는 두 정수의 곱을 결과 타입에 표현할 수 있는지 검사하고 범위를 벗어나면 예외를 던집니다.",
  "summary": "결과를 담는 변수의 크기뿐 아니라 곱하는 순간의 인수 타입을 확인해야 합니다.",
  "relations": [
    {
      "id": "java-parse-int",
      "type": "prerequisite"
    },
    {
      "id": "data-type-conversion",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.lang.Math",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html",
      "checked": "2026-12-12",
      "scope": "int 및 long 곱셈의 범위를 검사하는 multiplyExact와 산술 예외"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "int의 최댓값에 1과 2를 각각 multiplyExact로 곱하면 결과가 어떻게 다른가요?",
    "answer": "1을 곱하면 그대로 최댓값을 얻습니다. int인 2와 곱하면 결과가 범위를 넘으므로 산술 예외가 납니다."
  }
}
---

가로와 세로가 각각 50,000칸인 지도의 전체 칸 수는 2,500,000,000입니다. 두 길이를 int로 받아 Math.multiplyExact(width, height)를 부르면 int가 표현하는 양수의 한계보다 커서 ArithmeticException이 발생합니다.

호출 결과를 받는 변수를 long으로 선언해도 인수 둘이 int라면 같은 검사를 거칩니다. 반환값을 대입하기 전에 곱셈이 먼저 끝나야 하기 때문입니다.

더 큰 지도를 다루려면 인수를 long으로 변환하고 Math.multiplyExact((long) width, (long) height)를 호출합니다. 이 예의 곱은 long으로 표현할 수 있습니다. long도 범위가 한정돼 있으므로 계산할 최대 크기는 확인해야 합니다.
