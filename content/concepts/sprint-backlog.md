---
{
  "id": "sprint-backlog",
  "name": "스프린트 백로그",
  "aliases": [
    "Sprint Backlog"
  ],
  "tags": [
    "스크럼"
  ],
  "domains": [
    "it-management"
  ],
  "definition": "스프린트 백로그는 해당 스프린트의 목표, 선택한 제품 백로그 항목, 결과를 만들기 위한 실행 계획으로 구성됩니다.",
  "summary": "왜 하는지, 무엇을 선택했는지, 어떻게 해낼지를 함께 보여 줍니다. 개발자가 일하면서 새로 알게 된 내용에 맞춰 갱신합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sprint-goal"
    },
    {
      "type": "prerequisite",
      "id": "product-backlog"
    },
    {
      "type": "related",
      "id": "scrum-developers"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Scrum Guide | Scrum Guides",
      "url": "https://scrumguides.org/scrum-guide.html",
      "checked": "2026-12-12",
      "scope": "목표, 선택 항목과 실행 계획"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "이번 주에 할 기능 이름만 여섯 개가 적혀 있습니다. 스프린트 백로그로 쓰려면 무엇을 더 드러낼까요?",
    "answer": "그 기능들이 함께 이루려는 스프린트 목표와 실제로 사용할 수 있는 결과를 만들기 위한 실행 계획을 명시합니다."
  }
}
---

목표는 모바일에서 지난 주문을 다시 찾을 수 있게 하는 것입니다. 팀은 주문 목록과 날짜 필터를 선택하고 화면 구현, 조회 연결, 작은 화면 검증을 계획했습니다.

개발 중 일부 주문의 시각이 다른 시간대로 표시되는 문제가 드러났습니다. 목표를 달성하려면 날짜가 정확해야 하므로 개발자들은 변환 기준을 맞추고 자정 전후의 사례를 검증하는 작업을 추가합니다.

예상보다 작업이 커졌다면 제품 책임자와 어느 범위가 목표에 필요한지 다시 협의합니다. 처음 적은 할 일의 개수를 그대로 지키는 것보다 지금 남은 일이 보이도록 계획을 관리하는 편이 판단에 도움이 됩니다.
