---
{
  "id": "java-local-date",
  "name": "LocalDate와 월말 보정",
  "aliases": [
    "Java LocalDate",
    "LocalDate.plusMonths"
  ],
  "tags": [
    "Java",
    "날짜 계산"
  ],
  "domains": [
    "programming"
  ],
  "definition": "LocalDate는 자바에서 시각과 시간대 없이 연도와 월, 일을 표현하는 변경 불가능한 날짜 객체입니다.",
  "summary": "월을 더할 때 같은 일자가 없는 달이라면 유효한 마지막 날짜로 조정합니다.",
  "relations": [
    {
      "id": "class-instance",
      "type": "prerequisite"
    },
    {
      "id": "java-string-equals",
      "type": "related"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.time.LocalDate",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/LocalDate.html",
      "checked": "2026-12-12",
      "scope": "시간대 없는 날짜의 불변성과 plusMonths의 유효한 말일 조정"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "2024년 1월 31일에 한 달을 더하면 며칠이며 2025년 결과와 왜 다를까요?",
    "answer": "2024년은 윤년이라 2월 29일이 마지막 날입니다. 2025년의 마지막 날은 2월 28일입니다."
  }
}
---

1월 31일에 등록한 독서 모임의 다음 회의를 한 달 뒤로 정합니다. LocalDate.of(2025, 1, 31)에 plusMonths(1)을 적용하면 2월에 31일이 없으므로 2025년 2월 28일이 됩니다. 처음 날짜 객체는 그대로입니다.

이 2월 날짜에서 또 한 달을 더하면 3월 28일입니다. 반면 처음 1월 31일에서 한꺼번에 두 달을 더하면 3월 31일이 됩니다. 한 번 조정한 뒤에는 31일을 기준으로 삼았다는 정보가 날짜 안에 남지 않습니다.

매월 같은 기준일로 회의를 잡으려면 처음 날짜와 몇 개월째인지를 보관해 계산할 수 있습니다. 매달 무조건 말일이라는 조건은 시작일이 30일인 달도 있으므로 별도 규칙으로 정해야 합니다.
