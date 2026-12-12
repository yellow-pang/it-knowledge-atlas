---
{
  "id": "keyboard-order",
  "name": "키보드 초점 순서",
  "aliases": [
    "Focus Order"
  ],
  "tags": [
    "웹 접근성"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "키보드 초점 순서는 사용자가 순차 이동 키를 누를 때 조작 대상이 선택되는 차례입니다.",
  "summary": "화면에서 보이는 배치와 이동하는 순서가 달라도 업무의 의미와 조작 가능성이 보존돼야 합니다. 실제 입력 흐름을 따라 확인합니다.",
  "relations": [
    {
      "type": "related",
      "id": "html-landmark"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Understanding Success Criterion 2.4.3: Focus Order | WAI | W3C",
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html",
      "checked": "2026-12-12",
      "scope": "의미를 보존하는 순서"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "배송지 입력 중 결제 영역으로 초점이 갔다가 나머지 주소 칸으로 돌아옵니다. 먼저 무엇을 확인할까요?",
    "answer": "실제 순차 이동 경로와 문서 안의 요소 순서를 대조합니다. 배송지 입력을 연속해 끝내고 결제로 이동할 수 있게 정리합니다."
  }
}
---

예약 화면에 출발지와 도착지, 검색 버튼이 있습니다. 작은 화면에서 버튼을 아래로 보냈는데 Tab을 누르니 출발지에서 바로 검색으로 갔다가 도착지로 돌아옵니다.

화면 배치만 바꾸면 문서 안의 요소 순서는 그대로일 수 있습니다. 먼저 문서에서 입력 두 개 다음에 버튼이 오도록 정리하고 키보드로 이동합니다. 역방향으로도 확인합니다.

서로 독립적인 메뉴가 꼭 눈으로 보는 좌우 순서를 따라야 하는 것은 아닙니다. 중요한 점은 앞 단계가 필요한 작업을 건너뛰거나 다른 양식으로 갑자기 넘어가서 맥락을 잃지 않는 것입니다.
