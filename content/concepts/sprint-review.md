---
{
  "id": "sprint-review",
  "name": "스프린트 리뷰",
  "aliases": [
    "Sprint Review"
  ],
  "tags": [
    "스크럼"
  ],
  "domains": [
    "it-management"
  ],
  "definition": "스프린트 리뷰는 스크럼 팀과 주요 이해관계자가 스프린트 결과와 주변의 변화를 살피고 앞으로 무엇을 할지 논의하는 자리입니다.",
  "summary": "사용할 수 있는 결과를 함께 보고 제품 목표에 얼마나 가까워졌는지 판단합니다. 새 정보를 바탕으로 제품 백로그를 조정할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sprint-goal"
    },
    {
      "type": "prerequisite",
      "id": "definition-of-done"
    },
    {
      "type": "related",
      "id": "sprint-retrospective"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Scrum Guide | Scrum Guides",
      "url": "https://scrumguides.org/scrum-guide.html",
      "checked": "2026-12-12",
      "scope": "성과와 이후 방향 점검"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "새 보고서를 고객과 확인하다가 법인별 분류가 빠진 것을 알았습니다. 리뷰 결과를 어디에 반영할까요?",
    "answer": "제품 가치와 영향을 논의한 뒤 제품 백로그의 항목이나 순서를 조정할 수 있습니다. 다음 실행 계획은 이후 계획 회의에서 구체화합니다."
  }
}
---

도서관이 새 예약 화면을 사용해 봅니다. 팀은 예약까지 누르는 횟수를 줄였지만 사서들은 대리 수령이 가능한지 묻는 전화가 더 많아졌다고 전합니다. 기능 시연만 했다면 알기 어려웠을 변화입니다.

팀은 완료된 예약 흐름을 사서와 함께 따라갑니다. 수령 조건을 보여 주는 시점이 늦다는 가설을 세우고 안내 개선과 검색 속도 개선 중 무엇을 먼저 확인할지 논의합니다.

리뷰에서 나온 요청이 곧바로 다음 스프린트의 확정 작업이 되지는 않습니다. 제품 백로그에 새 근거를 반영하고 다른 필요와 함께 순서를 검토합니다. 사용할 수 있는 결과의 배포를 리뷰 때까지 미룰 필요도 없습니다.
