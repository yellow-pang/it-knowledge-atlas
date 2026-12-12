---
{
  "id": "procedural-seed",
  "name": "절차적 지형 생성과 시드",
  "aliases": [
    "procedural generation",
    "seed",
    "픽셀 바이오스피어"
  ],
  "tags": [
    "2026 기술 실습",
    "행성 지도 실습",
    "Star 실습",
    "스타 실습",
    "Pixel Biosphere",
    "monancho/pixel-biosphere"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "절차적 생성은 정해진 규칙과 입력값으로 지형 같은 결과를 만드는 방식이며, 시드는 같은 결과를 다시 만들기 위해 보관하는 시작값입니다.",
  "summary": "친구에게 같은 강을 보여 주려면 어느 행성을 만들었는지와 그 행성의 어느 지점을 보고 있는지를 구분해 전달해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "function-parameters-return"
    },
    {
      "type": "related",
      "id": "randomized-search-cv"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Pixel Biosphere · How it works",
      "url": "https://github.com/monancho/pixel-biosphere",
      "checked": "2026-12-12",
      "scope": "하나의 시드로 지형을 생성하는 원리와 seed, x, y, level에 따른 시작 화면 구분"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "같은 시드로 열었는데 한 사람은 행성 전체를, 다른 사람은 강가를 봅니다. 지형 생성이 잘못됐다고 판단하기 전에 무엇을 맞출까요?",
    "answer": "프로그램 버전과 생성 설정을 확인한 뒤 위치 x·y와 확대 단계 level을 맞춥니다. 같은 지형도 위치와 시각에 따라 다르게 보입니다."
  }
}
---

Pixel Biosphere는 시드 하나에서 산과 해안선, 하천과 식생을 생성합니다. 같은 생성 규칙과 설정이라면 같은 시드를 넣어 같은 지형을 다시 만들 수 있습니다.

연습용 행성의 시드를 pine으로 정합니다. 한 사람은 전체 지도를 보고 다른 사람은 강가에 서 있습니다. 같은 지형이어도 현재 위치와 확대 단계가 다르면 보이는 장면이 달라집니다.

프로젝트의 시작 위치 예시에서 x와 y는 위치를, level은 보는 단계를 나타냅니다. 강가를 함께 확인하려면 시드와 위치, 단계를 기록하세요. 시간대가 다르면 그림자도 달라질 수 있습니다.

지형을 만드는 규칙 자체가 바뀌는 경우까지 대비하려면 프로그램 버전도 남깁니다. 시드가 같다는 조건만으로 모든 버전의 화면이 같을 것이라 가정하지 마세요.
