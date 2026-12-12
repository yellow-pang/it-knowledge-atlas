---
{
  "id": "reduced-motion",
  "name": "동작 줄이기 환경 설정",
  "aliases": [
    "prefers-reduced-motion"
  ],
  "tags": [
    "반응형 웹"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "prefers-reduced-motion은 사용자가 불필요한 화면 움직임을 줄이도록 기기에 설정했는지 CSS에서 확인하는 조건입니다.",
  "summary": "이동 효과를 줄여도 상태 변화는 알아볼 수 있어야 합니다. 효과를 끄기 전에 그 효과가 어떤 정보를 전달하는지 적어 봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "media-query"
    },
    {
      "type": "related",
      "id": "focus-visible"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "prefers-reduced-motion CSS media feature - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion",
      "checked": "2026-12-12",
      "scope": "사용자 선호와 대체 스타일"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "진행 막대의 반복 움직임을 없앴더니 전송 중인지 알기 어렵습니다. 무엇을 남길까요?",
    "answer": "‘전송 중’과 진행률, 완료나 실패를 글로 표시합니다. 이동 효과를 사용하지 않아도 현재 상태가 전달돼야 합니다."
  }
}
---

파일을 저장하면 오른쪽에서 큰 알림 상자가 미끄러져 들어옵니다. 평소에는 시선을 끌지만 화면 이동에 민감한 사람에게는 부담이 될 수 있습니다.

기본 화면에 ‘저장 완료’라는 결과를 바로 표시합니다. 움직임을 줄이는 설정이 감지된 경우에는 상자가 먼 거리를 이동하는 효과를 빼고 같은 위치에서 결과 문구만 보여 줍니다.

기기 설정을 바꾼 뒤 저장과 실패를 한 번씩 확인합니다. 알림을 통째로 감춰 버리거나 애니메이션이 끝날 때만 다음 버튼이 활성화되게 만들면 핵심 동작까지 사라질 수 있습니다.
