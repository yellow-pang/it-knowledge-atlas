---
{
  "id": "acceptance-criteria",
  "name": "인수 조건",
  "aliases": [
    "Acceptance Criteria",
    "수용 기준",
    "인수 기준"
  ],
  "tags": [
    "기대 결과",
    "완료 조건",
    "사용자 요구"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "인수 조건은 구현된 기능이 합의한 요구를 충족하는지 판정할 때 확인할 구체적인 조건입니다.",
  "summary": "“이어 읽기가 잘 된다”를 실제 화면에서 확인하려면 시작 상태와 행동, 기대 결과를 적습니다. 이력이 있을 때와 없을 때를 나누면 첫 방문에서 빠진 동작도 드러납니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "user-story"
    },
    {
      "type": "related",
      "id": "integration-test"
    },
    {
      "type": "related",
      "id": "model-evaluation"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "GOV.UK · Writing user stories",
      "url": "https://www.gov.uk/service-manual/agile-delivery/writing-user-stories",
      "checked": "2026-12-12",
      "scope": "사용자·필요한 일·목적을 담는 방법과 Acceptance criteria의 결과 확인 목록"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "마지막에 읽은 글 한 편으로 돌아가는 기능입니다. A 다음에 B를 읽고 앱을 다시 열었습니다. 이 사용자를 위한 인수 조건과 이력이 전혀 없는 사람을 위한 인수 조건을 각각 만들어 보세요.",
    "answer": "예를 들어 이력이 있으면 첫 화면의 이어 읽기를 눌러 B가 열려야 합니다. 이력이 없으면 이어 읽기 대신 첫 글을 선택할 수 있는 목록이 보여야 합니다. 두 동작은 팀에서 합의할 수 있는 예시입니다."
  }
}
---

이어 읽기 기능을 시연하자 한 사람은 글 제목만 보여도 된다고 말합니다. 다른 사람은 제목을 누르면 읽던 글까지 열려야 한다고 생각합니다. 이런 차이를 개발 전에 정리합니다.

먼저 출발점을 정합니다. 같은 계정에서 글 A를 읽은 다음 B를 열었고 두 글 모두 아직 읽을 수 있습니다. 앱을 다시 열었을 때 무엇을 보면 통과일까요?

첫 화면에 B의 제목이 보이고 이어 읽기를 누르면 B의 본문이 열린다고 합의합니다. 제목이 정확해도 A가 열린다면 이 조건을 충족하지 못합니다.

처음 방문한 사람에게는 마지막 글이 없습니다. 이때 글 목록을 보여 주기로 정하면 빈 화면이 나온 경우도 판정할 수 있습니다. 삭제된 글의 처리까지 정하려면 세 번째 상황을 더 논의합니다.
