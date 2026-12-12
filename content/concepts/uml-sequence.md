---
{
  "id": "uml-sequence",
  "name": "순차 다이어그램",
  "aliases": [
    "Sequence Diagram"
  ],
  "tags": [
    "UML"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "순차 다이어그램은 특정 상황에서 참여자들이 메시지를 주고받는 순서를 생명선을 따라 나타내는 UML 상호작용도입니다.",
  "summary": "참여자와 요청, 응답을 나누고 조건에 따라 흐름이 달라지는 곳을 표시합니다. 그림에서 세로 간격이 실제 걸린 시간과 같지는 않습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "uml-use-case"
    },
    {
      "type": "related",
      "id": "uml-class"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Sequence Diagram syntax and features",
      "url": "https://plantuml.com/sequence-diagram",
      "checked": "2026-12-12",
      "scope": "참여자 간 메시지 순서"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "결제 거절 뒤에도 발송 요청을 보낸 것으로 보입니다. 어디를 살펴봐야 할까요?",
    "answer": "발송 메시지가 승인 분기 안에 있는지 봅니다. 두 분기가 만난 뒤 무조건 전송하도록 놓였다면 거절 때도 실행될 수 있습니다."
  }
}
---

대출 버튼을 누르면 화면이 대출 서비스에 도서 번호를 보냅니다. 서비스는 자료실에 대출 가능 여부를 묻고 가능하다는 답을 받은 뒤 대출 기록을 만듭니다. 마지막에 화면에 반납 예정일을 보냅니다.

각 참여자의 생명선을 아래로 읽으며 보내는 쪽과 받는 쪽을 화살표로 잇습니다. 자료실이 대출 중이라고 답했을 때의 흐름은 alt 구역에서 조건으로 구별합니다. 그 안에서는 새 대출 기록을 만들지 않습니다.

정상 경로에만 집중하면 대출 실패 뒤에도 완료 화면을 그리는 오류를 놓치기 쉽습니다. 두 경로의 마지막 응답과 그 전에 만들어진 기록을 각각 비교합니다.
