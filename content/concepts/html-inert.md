---
{
  "id": "html-inert",
  "name": "비활성 하위 영역",
  "aliases": [
    "inert"
  ],
  "tags": [
    "웹 접근성"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "inert는 요소와 그 하위 영역을 키보드 초점이나 클릭 같은 사용자 상호작용에서 제외하는 HTML 속성입니다.",
  "summary": "화면에 그려진 상태와 조작 가능한 상태를 따로 정할 수 있습니다. 비활성 영역은 접근성 트리에서도 빠지므로 필요한 안내는 밖에 둡니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "keyboard-order"
    },
    {
      "type": "compare",
      "id": "html-disabled"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "inert HTML global attribute - HTML | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert",
      "checked": "2026-12-12",
      "scope": "초점, 입력과 접근성 트리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "로딩 중인 패널 안에 ‘로딩 취소’ 버튼이 있습니다. 패널 전체에 inert를 붙이면 어떤 문제가 생길까요?",
    "answer": "취소 버튼도 함께 비활성화됩니다. 계속 사용할 조작은 바깥으로 옮기거나 잠글 범위를 좁혀야 합니다."
  }
}
---

가로로 넘기는 안내 화면에 카드가 세 장 있습니다. 현재 카드 한 장만 보이도록 나머지를 옆으로 옮겼지만 Tab을 누르면 보이지 않는 카드의 링크로 초점이 갑니다.

사용할 수 없는 두 카드에 inert를 설정합니다. 다음 카드로 전환할 때는 새 카드에서 속성을 제거하고 이전 카드를 비활성화합니다. 초점이 어디에 남는지도 확인합니다.

이 속성만으로 카드 색이나 위치가 달라지지 않습니다. 비활성 상태가 보이도록 표시하고 다음 카드로 이동할 버튼은 비활성 영역 밖에 둡니다. 버튼이 같이 잠기면 사용자가 그 상태를 풀 수 없습니다.
