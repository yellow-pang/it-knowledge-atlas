---
{
  "id": "java-parse-int",
  "name": "자바의 정수 해석과 진법",
  "aliases": [
    "Integer.parseInt",
    "자바 정수 파싱"
  ],
  "tags": [
    "Java",
    "정수 변환"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Integer.parseInt는 문자열을 지정한 진법의 부호 있는 int 값으로 해석하는 자바 메서드입니다.",
  "summary": "숫자로만 이뤄진 입력도 진법과 표현 범위에 맞아야 변환할 수 있습니다.",
  "relations": [
    {
      "id": "data-type-conversion",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.lang.Integer",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html",
      "checked": "2026-12-12",
      "scope": "문자열과 진법을 받는 parseInt의 정수 범위 및 변환 실패"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "색상 코드의 한 부분 \"1A\"에 진법 16을 주면 얼마이며 진법을 생략하면 어떻게 될까요?",
    "answer": "16과 10을 더해 26입니다. 십진수에는 A를 쓸 수 없어 생략한 호출에서는 변환 예외가 납니다."
  }
}
---

표시등 여럿의 켜짐과 꺼짐을 이진수 "101"로 기록합니다. Integer.parseInt("101")은 진법을 생략해 십진수 101을 줍니다. 두 번째 인수로 2를 주면 각 자리가 4, 2, 1을 뜻하므로 4와 1을 더한 5가 됩니다.

한 칸에 2가 잘못 들어온 "102"는 이진수로 해석할 수 없습니다. Integer.parseInt("102", 2)를 호출하면 NumberFormatException이 발생합니다. 이때 0으로 바꾸면 모든 등이 꺼진 정상 기록과 구별하기 어렵습니다.

십진수 "2147483648"처럼 숫자를 올바르게 써도 int 최댓값을 넘으면 같은 예외가 납니다. 입력을 고쳐야 하는지 더 넓은 타입을 선택해야 하는지 따로 점검합니다.
