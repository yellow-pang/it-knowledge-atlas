---
{
  "id": "unit-test",
  "name": "단위 테스트",
  "aliases": [
    "Unit Testing",
    "Unit Test",
    "단위테스트",
    "유닛 테스트"
  ],
  "tags": [
    "기대 결과",
    "경계값",
    "Jest"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "단위 테스트는 함수처럼 작은 부분을 다른 부분과 분리해 정해 둔 입력에서 기대한 동작을 하는지 확인하는 검사입니다.",
  "summary": "복습일 계산을 확인하려면 오늘 날짜와 평가를 직접 넣고 반환한 날짜를 예상과 비교합니다. 시계나 데이터베이스가 없어도 연말처럼 드문 상황을 반복해서 검사할 수 있습니다.",
  "relations": [
    {
      "type": "compare",
      "id": "integration-test"
    },
    {
      "type": "related",
      "id": "metamorphic-testing"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Microsoft Learn · ASP.NET Core 10 통합 테스트",
      "url": "https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0",
      "checked": "2026-12-12",
      "scope": "Introduction to integration tests 절의 독립된 단위와 둘 이상의 구성 요소를 연결한 테스트, 데이터베이스 사용 예"
    },
    {
      "title": "Jest · Getting Started",
      "url": "https://github.com/jestjs/jest",
      "checked": "2026-12-12",
      "scope": "README의 함수 단위 테스트 예제와 expect, toBe를 이용한 값 비교"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "서울 날짜로 평가일에서 사흘 뒤를 반환하는 함수를 검사합니다. 2026년 12월 30일에 ‘어려움’을 넣으면 어떤 날짜를 기대하며, 이 검사만으로 실제 저장까지 확인할 수 있을까요?",
    "answer": "12월 31일, 1월 1일, 1월 2일 순이므로 2027년 1월 2일을 기대합니다. 함수가 돌려준 값만 비교하므로 실제 저장 여부는 알 수 없습니다."
  }
}
---

‘어려움’으로 평가한 날부터 사흘 뒤가 다음 복습일이라고 합시다. 연도가 바뀔 때도 계산이 맞는지 궁금합니다. 새해가 될 때까지 기다리는 대신 날짜를 입력으로 받는 함수를 검사합니다.

먼저 조건을 정합니다. 서울 시각으로 2026년 12월 30일 정오와 ‘어려움’을 준비합니다. 평가한 날을 빼고 하루씩 세면 12월 31일, 1월 1일, 1월 2일입니다. 따라서 기대 결과는 ‘2027-01-02’입니다.

함수를 실행한 뒤 반환한 날짜 문자열을 기대 결과와 비교합니다. 자바스크립트 테스트 도구인 Jest에서는 expect에 실제 값을 넣고 toBe로 기대한 문자열과 일치하는지 확인할 수 있습니다.

이 검사가 통과해도 저장 과정에서 날짜를 잘못 바꿀 수 있습니다. 함수가 결과를 계산하는 부분과 그 결과가 다른 곳으로 넘어가는 부분은 따로 점검해야 합니다.
