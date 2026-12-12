---
{
  "id": "integration-test",
  "name": "통합 테스트",
  "aliases": [
    "Integration Test",
    "Integration Testing",
    "통합테스트"
  ],
  "tags": [
    "데이터베이스",
    "재전송",
    "중복 저장"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "통합 테스트는 둘 이상의 구성 요소를 연결해 서로 주고받은 정보가 기대한 결과로 이어지는지 확인하는 검사입니다.",
  "summary": "복습 저장 요청을 두 번 보냈을 때 두 응답이 같아도 이력은 두 번 쌓일 수 있습니다. 요청을 받는 앱과 테스트용 데이터베이스를 연결하고 저장 전후의 이력까지 비교합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "unit-test"
    },
    {
      "type": "compare",
      "id": "unit-test"
    },
    {
      "type": "related",
      "id": "http-idempotency"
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
      "title": "RFC 9110 · 9.2.2 Idempotent Methods",
      "url": "https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2",
      "checked": "2026-12-12",
      "scope": "반복 요청의 의도한 효과와 응답의 구분. 요청 번호로 중복 저장을 막는 규칙은 앱 사례"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 요청 번호와 내용은 한 번만 저장하는 앱입니다. 이력이 4건일 때 새 번호로 한 번 저장한 뒤 같은 요청을 다시 보내면 이력은 각각 몇 건이어야 할까요? 두 응답만 비교하면 무엇을 놓칠까요?",
    "answer": "첫 저장 뒤 5건, 재전송 뒤에도 5건이어야 합니다. 응답이 같아도 두 번째 저장이 일어나 6건이 될 수 있으므로 데이터베이스에서 실제 이력을 확인합니다."
  },
  "comparisonTable": {
    "caption": "복습 기능에서 확인하는 범위",
    "columns": [
      "기준",
      "단위 테스트 예",
      "통합 테스트 예"
    ],
    "rows": [
      [
        "대상",
        "날짜 계산 함수",
        "앱과 테스트 DB"
      ],
      [
        "입력",
        "시각과 평가",
        "저장 요청과 재전송"
      ],
      [
        "확인",
        "반환 날짜",
        "응답과 실제 이력"
      ]
    ]
  }
}
---

테스트용 데이터베이스에 한 개념의 복습 이력을 네 건 준비합니다. 다른 사람의 요청은 없습니다. 앱은 같은 번호와 내용으로 다시 들어온 요청에 처음 결과를 돌려주고 이력을 추가하지 않기로 했습니다.

새 요청 번호 21로 ‘다시’를 보냅니다. 응답을 받고 데이터베이스에서 이력이 다섯 건으로 늘었는지 봅니다. 저장한 다음 복습일도 응답에 적힌 날짜와 맞춰 봅니다.

21번으로 ‘다시’를 한 번 더 보냅니다. 응답이 처음과 같아도 이력이 여섯 건이면 중복입니다. 번호가 앱에서 저장 함수로 제대로 전달됐는지, 저장할 때 이전 번호를 확인했는지 조사합니다.

이번에는 22번으로 새 평가를 보냅니다. 같은 ‘다시’라도 새 요청이므로 정상이라면 다섯 건에서 여섯 건이 됩니다. 이 비교로 새 평가까지 잘못 막는 경우도 찾아낼 수 있습니다.
