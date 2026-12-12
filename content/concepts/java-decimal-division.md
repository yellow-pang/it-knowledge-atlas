---
{
  "id": "java-decimal-division",
  "name": "BigDecimal 나눗셈과 자릿수",
  "aliases": [
    "BigDecimal.divide",
    "자바 십진수 반올림"
  ],
  "tags": [
    "Java",
    "십진 연산"
  ],
  "domains": [
    "programming"
  ],
  "definition": "BigDecimal의 나눗셈은 정확한 십진 결과를 구하거나 지정한 자릿수까지 반올림한 결과를 구하는 연산입니다.",
  "summary": "정확하게 나누어떨어지지 않는 상황에서 어느 정도까지 표시할지 결정해야 합니다.",
  "relations": [
    {
      "id": "java-exact-multiply",
      "type": "prerequisite"
    },
    {
      "id": "java-parse-int",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.math.BigDecimal",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/math/BigDecimal.html",
      "checked": "2026-12-12",
      "scope": "나눗셈의 유한 십진 표현 가능성과 소수 자릿수 및 반올림 방식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "BigDecimal 값 1을 8로 나눈 결과를 정확하게 구할 수 있을까요? 두 자리까지 HALF_UP을 적용하면 어떻게 되나요?",
    "answer": "정확한 결과 0.125는 유한하게 표현됩니다. 셋째 자리가 5라서 지정한 방식으로 두 자리까지 반올림하면 0.13입니다."
  }
}
---

길이 10m의 끈을 세 묶음에 균등하게 배분합니다. 길이와 묶음 수를 BigDecimal로 만들고 ten.divide(three)를 호출하면 ArithmeticException이 납니다. 3.333…을 유한한 소수 자릿수 안에 정확히 담을 수 없기 때문입니다.

ten.divide(three, 2, RoundingMode.HALF_UP)을 호출하면 소수점 아래 두 자리까지 남겨 3.33을 얻습니다. 세 묶음에 이만큼씩 실제로 나누면 9.99m여서 0.01m가 남습니다.

표시한 값과 실제로 배분한 값을 똑같이 취급하면 남은 길이를 놓칩니다. 원래 길이의 합이 중요하다면 배분 후 차이를 계산하고 남은 길이를 처리할 규칙도 함께 정합니다.
