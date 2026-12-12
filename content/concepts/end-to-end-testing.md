---
{
  "id": "end-to-end-testing",
  "name": "종단 간 테스트",
  "aliases": [
    "End-to-End Testing",
    "E2E",
    "E2E 테스트",
    "엔드 투 엔드 테스트",
    "Playwright"
  ],
  "tags": [
    "브라우저 자동화",
    "사용자 시나리오",
    "테스트 격리"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "종단 간 테스트는 사용자의 한 가지 목적을 정하고 그 일을 시작하는 지점부터 결과를 확인하는 지점까지 여러 구성 요소가 함께 동작하는지 검사하는 방법입니다.",
  "summary": "저장 버튼을 누르면 성공 메시지가 떠도 다시 접속했을 때 날짜가 사라질 수 있습니다. 학습자가 나중에 같은 기록을 찾는 것이 목표라면 다시 열어서 확인하는 단계까지 포함합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "integration-test"
    },
    {
      "type": "related",
      "id": "acceptance-criteria"
    },
    {
      "type": "related",
      "id": "regression-testing"
    },
    {
      "type": "compare",
      "id": "integration-test"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Playwright · Installation",
      "url": "https://playwright.dev/docs/intro",
      "checked": "2026-12-12",
      "scope": "Playwright Test의 웹 앱 종단 간 검사와 지원 브라우저"
    },
    {
      "title": "Playwright · Best Practices",
      "url": "https://playwright.dev/docs/best-practices",
      "checked": "2026-12-12",
      "scope": "Test user-visible behavior와 테스트 간 격리, Control the data, Use locators의 역할·텍스트 기반 선택"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "학습 앱에서 “평가를 저장한 사용자는 다시 접속해도 같은 예정일을 본다”는 조건을 검사합니다. 버튼을 누른 뒤 ‘저장됨’만 확인하는 검사의 빈틈은 무엇이며 어떤 절차를 더할까요? 저장 서버를 가짜 응답으로 대신했다면 무엇을 단정할 수 없나요?",
    "answer": "표시만 성공하고 기록이 남지 않는 경우를 놓칩니다. 처음에는 기록이 없는 시험 계정으로 저장하고 같은 계정으로 새로 접속해 해당 글의 예정일을 기대한 날짜와 비교합니다. 가짜 응답만 썼다면 실제 서버와 저장소가 기록을 보존하는지는 알 수 없습니다."
  }
}
---

학습자가 확인하려는 것은 앱을 다시 열어도 저장한 글의 복습 예정일이 그대로 보이는지입니다. 시험용 앱과 별도 저장소를 준비하고 기존 기록이 없는 계정을 씁니다. 시험 날짜를 4월 28일로 정하고 ‘기억남’의 복습 간격을 7일로 설정합니다.

브라우저에서 글을 열고 ‘기억남’을 선택해 저장합니다. 이어서 같은 계정으로 새로운 브라우저 세션에서 학습 기록을 엽니다. 방금 평가한 글에 5월 5일이 표시되는지 확인합니다.

이 절차는 Playwright 같은 도구로 자동화할 수 있습니다. 버튼의 모양을 정하는 코드 대신 사용자에게 보이는 이름과 버튼 역할을 기준으로 찾으면 화면 배치가 바뀌어도 같은 동작을 시험하기 쉽습니다.

시험을 다시 할 때 이전 성공 기록이 남아 있으면 이번에 저장하지 못했는데도 통과할 수 있습니다. 매번 구별되는 시험 계정이나 분리된 데이터를 쓰는 이유입니다. 저장 요청에 미리 준비한 답만 돌려주는 시험이라면 실제 저장소까지 확인했다고 말할 수 없습니다.

저장 기능과 데이터베이스가 정보를 주고받는 부분만 연결해 확인하는 통합 테스트도 유용합니다. 이 검사에서 저장이 잘돼도 브라우저가 다른 글의 날짜를 표시하는 오류는 놓칠 수 있습니다. 사용자 화면까지 포함해 다시 확인하는 이유입니다.
