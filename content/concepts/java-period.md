---
{
  "id": "java-period",
  "name": "달력 기간의 연·월·일 성분",
  "aliases": [
    "Java Period",
    "Period.between"
  ],
  "tags": [
    "Java",
    "날짜 계산"
  ],
  "domains": [
    "programming"
  ],
  "definition": "Period는 두 날짜 사이의 차이 등을 연, 월, 일이라는 달력 단위로 표현하는 자바 타입입니다.",
  "summary": "기간에서 일 성분만 꺼내면 처음부터 끝까지 지난 전체 일수와 다른 값이 나올 수 있습니다.",
  "relations": [
    {
      "id": "java-local-date",
      "type": "prerequisite"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Java SE 17 API · java.time.Period",
      "url": "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/Period.html",
      "checked": "2026-12-12",
      "scope": "날짜 사이의 완전한 월과 나머지 일수 및 기간의 날짜 단위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 자료를 대조하고 설명과 실습 예시, 회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "2025년 2월 1일부터 3월 1일까지 Period.between의 일 성분이 0이라면 같은 날짜라는 뜻일까요?",
    "answer": "한 달에 정확히 해당해 남은 일 성분이 0입니다. 두 날짜는 28일 차이입니다."
  }
}
---

프로젝트를 2025년 3월 10일에 시작하고 4월 13일을 종료 경계로 삼았습니다. 두 LocalDate를 Period.between(start, end)에 넘기면 3월 10일에서 4월 10일까지 한 달과 남은 3일을 담은 기간이 나옵니다.

getMonths()는 1이고 getDays()는 3입니다. 실제 날짜 차이는 3월의 31일에 3일을 더한 34일입니다. 월을 따로 떼어 표현했기 때문에 일 성분만 표시하면 전체 소요일을 잘못 알리게 됩니다.

일 년을 넘는 기간에서도 월 성분만 조회하면 연 성분은 빠집니다. 달력상의 연차를 표시할지, 총 며칠 동안 진행했는지를 표시할지에 따라 계산 단위와 화면의 항목 이름을 함께 정합니다.
