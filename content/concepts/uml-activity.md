---
{
  "id": "uml-activity",
  "name": "UML 활동 다이어그램",
  "aliases": [
    "Activity Diagram",
    "활동도",
    "액티비티 다이어그램"
  ],
  "tags": [
    "결정 노드",
    "포크",
    "조인 노드"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "활동 다이어그램은 작업 사이의 흐름을 그려 어떤 조건에서 경로가 갈리고 어떤 작업을 함께 진행할 수 있는지 표현합니다.",
  "summary": "한 갈래만 고르는 결정과 여러 갈래를 모두 시작하는 분기를 구별합니다. 경로를 다시 모을 때도 어느 한쪽만 도착하면 되는지 모두 끝나야 하는지에 따라 기호가 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "software-requirement"
    },
    {
      "type": "compare",
      "id": "uml-use-case"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IBM Rhapsody · Adding control nodes",
      "url": "https://www.ibm.com/docs/en/engineering-lifecycle-management-suite/design-rhapsody/10.0.1?topic=diagrams-adding-control-nodes",
      "checked": "2026-12-12",
      "scope": "포크와 조인의 입력·출력 방향과 병행 작업 표현"
    },
    {
      "title": "IBM Research · RC23988",
      "url": "https://dominoweb.draco.res.ibm.com/reports/rc23988.pdf",
      "checked": "2026-12-12",
      "scope": "Control nodes의 결정·분기, 병합·동기화 구분"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "상품 수령은 택배와 매장 방문 중 하나만 선택합니다. 어느 방법이든 수령 후 만족도 조사를 보냅니다. 한편 발송 준비는 포장과 송장 출력이 모두 끝나야 완료됩니다. 두 경우의 경로를 각각 어떻게 모을까요?",
    "answer": "수령은 둘 중 하나만 실행되므로 병합 노드에서 들어온 흐름을 다음 작업으로 보냅니다. 발송 준비는 두 작업을 모두 기다려야 하므로 기본 조인 노드로 동기화합니다."
  }
}
---

예약한 도서가 준비되면 회원에게 연락합니다. 연락 방법은 문자와 이메일 중 하나입니다. 활동 다이어그램에서 마름모 모양의 결정 노드에 들어온 흐름이 회원의 선택에 따라 둘 중 한쪽으로 나갑니다.

연락이 끝나면 어느 쪽이든 발송 시각을 기록합니다. 두 경로를 병합 노드로 모으면 선택된 쪽에서 온 흐름을 그대로 다음 작업에 넘깁니다. 보내지도 않은 다른 연락의 완료를 기다릴 필요가 없습니다.

이번에는 도서를 인도하기 전에 회원증을 확인하고 서가에서 책을 가져오는 두 작업이 모두 필요합니다. 두 사람이 따로 처리할 수 있다면 굵은 막대 모양의 포크 노드에서 두 흐름으로 나눕니다.

책이 먼저 도착해도 회원증 확인이 남아 있으면 인도할 수 없습니다. 기본 조인 노드는 두 흐름이 모두 도착할 때까지 기다립니다. 이 자리에 병합 노드를 쓰면 한 작업만 끝나도 다음 단계가 시작될 수 있습니다.
