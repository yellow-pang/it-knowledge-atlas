---
{
  "id": "graphiti-validity",
  "name": "Graphiti의 시간에 따라 바뀌는 관계",
  "aliases": [
    "Graphiti",
    "시간 지식 그래프",
    "temporal knowledge graph"
  ],
  "tags": [
    "2026 기술 실습",
    "지식 그래프 실습",
    "Star 실습",
    "스타 실습",
    "Graphiti",
    "getzep/graphiti"
  ],
  "domains": [
    "ai"
  ],
  "definition": "시간 지식 그래프는 관계가 언제부터 언제까지 성립했는지 기록해 특정 시점의 상태를 다시 찾을 수 있게 합니다.",
  "summary": "팀의 담당자가 바뀌어도 작년 담당자에게 보낸 요청이 잘못됐다고 볼 수는 없습니다. 관계가 유효했던 기간을 먼저 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "graph"
    },
    {
      "type": "related",
      "id": "json-canvas-edge"
    },
    {
      "type": "related",
      "id": "asof-join"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Graphiti · Temporal Knowledge Graphs",
      "url": "https://github.com/getzep/graphiti",
      "checked": "2026-12-12",
      "scope": "관계의 유효 기간, 과거와 현재 상태, 근거 자료 추적"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "5월 1일부터 바뀐 담당자 공지를 5월 4일에 받았습니다. 5월 2일의 실제 담당자와 당시 알고 있던 담당자를 각각 설명하려면 무엇을 기록해야 할까요?",
    "answer": "관계가 유효한 시작일과 종료일, 공지를 접수한 시각과 근거를 구분합니다. 실제로는 새 담당자였어도 2일까지 받은 자료에는 옛 담당자가 남아 있을 수 있습니다."
  }
}
---

도서관의 자료 구매 담당자가 4월 1일에 민수에서 지현으로 바뀌었습니다. 현재 담당자만 덮어쓰면 3월 말 신청서를 누가 처리했는지 찾기 어렵습니다.

Graphiti가 다루는 시간 관계를 표로 연습해 봅시다. 도서관에서 민수로 가는 담당 관계는 4월 1일 직전까지, 지현으로 가는 관계는 4월 1일부터 유효하다고 적습니다. 이 예에서는 시작일을 포함하고 종료일을 제외합니다.

3월 31일을 물으면 첫 관계가, 4월 1일을 물으면 둘째 관계가 선택됩니다. 새 관계가 생겨도 옛 관계를 지우지 않았기 때문에 두 질문 모두 답할 수 있습니다.

인사 공지가 4월 3일에 도착했다면 변경이 효력을 얻은 날과 우리가 알게 된 날이 다릅니다. 공지의 출처와 접수 시각도 남겨 당시 왜 옛 담당자에게 연락했는지 설명해 보세요.
