---
{
  "id": "css-margin-collapse",
  "name": "수직 바깥 여백 상쇄",
  "aliases": [
    "Margin Collapsing"
  ],
  "tags": [
    "CSS"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "바깥 여백 상쇄는 일반적인 블록 배치에서 맞닿은 세로 여백 여러 개가 하나의 여백으로 합쳐지는 현상입니다.",
  "summary": "위 문단의 아래 여백과 다음 문단의 위 여백이 모두 양수라면 둘을 더한 만큼 벌어지지 않을 수 있습니다. 어떤 배치 방식인지 먼저 봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "css-box"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Mastering margin collapsing - CSS | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Margin_collapsing",
      "checked": "2026-12-12",
      "scope": "세로 여백이 겹치는 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "서로 상쇄되는 양수 여백 12와 18픽셀이 있습니다. 첫 여백만 15로 바꾼 뒤와 22로 바꾼 뒤 간격은 각각 얼마인가요?",
    "answer": "15일 때 큰 값은 여전히 18이므로 18픽셀입니다. 22로 키우면 22픽셀이 됩니다."
  }
}
---

일반 블록 문단 두 개가 위아래로 이어집니다. 첫 문단의 아래 여백은 24픽셀, 다음 문단의 위 여백은 16픽셀입니다. 두 여백이 바로 맞닿아 합쳐지면 사이 거리는 큰 쪽인 24픽셀입니다.

아래 문단의 위 여백을 20픽셀로 키워도 여전히 24보다 작아 간격이 그대로입니다. 값이 무시된 것처럼 보이는 이유입니다.

부모를 세로 방향의 플렉스 컨테이너로 바꾸면 두 자식 항목 사이에 같은 상쇄가 일어나지 않습니다. 배치 조건과 함께 살펴야 하며 음수 여백이 섞이면 단순히 큰 수만 고르는 계산도 달라집니다.
