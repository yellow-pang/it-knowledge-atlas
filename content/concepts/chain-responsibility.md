---
{
  "id": "chain-responsibility",
  "name": "책임 연쇄 패턴",
  "aliases": [
    "Chain of Responsibility"
  ],
  "tags": [
    "행동 패턴"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "책임 연쇄는 요청을 여러 처리자에 차례로 전달하고 각 처리자가 직접 처리하거나 다음에 넘길지 정하는 패턴입니다.",
  "summary": "같은 요청이라도 연결 순서와 중단 기준에 따라 결과가 달라집니다. 아무도 처리하지 못하는 경우의 동작도 정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "coupling-and-cohesion"
    },
    {
      "type": "compare",
      "id": "object-decorator"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Chain of Responsibility",
      "url": "https://refactoring.guru/design-patterns/chain-of-responsibility",
      "checked": "2026-12-12",
      "scope": "처리 위임과 중단 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "모든 파일을 받는 처리자와 사진만 압축하는 처리자가 있습니다. 첫 일치에서 멈춘다면 순서를 어떻게 정할까요?",
    "answer": "사진 처리자를 먼저 둡니다. 일반 처리자를 앞에 놓으면 사진도 거기서 끝나 압축 단계에 도달하지 않습니다."
  }
}
---

도서관 문의가 들어오면 일반 창구는 대출 연장에 답합니다. 해결하지 못하면 자료실에 넘기고, 자료실에서도 답하지 못하는 구매 신청은 담당 부서가 처리합니다.

각 창구는 자신이 맡은 문의인지 판별하고 답했다면 그 자리에서 전달을 끝냅니다. 담당이 아니면 다음 창구로 보냅니다. 처음 접수한 쪽이 모든 문의별 처리 절차를 알 필요는 없습니다.

모든 문의에 기본 답을 하는 창구를 맨 앞에 두면 전문 창구에 요청이 닿지 않을 수 있습니다. 반대로 끝까지 맡을 곳이 없으면 접수 번호를 남기고 미처리 상태를 알려야 요청이 조용히 사라지지 않습니다.
