---
{
  "id": "json-canvas-edge",
  "name": "Obsidian과 JSON Canvas의 연결 방향",
  "aliases": [
    "JSON Canvas",
    "옵시디언",
    "fromNode",
    "toNode"
  ],
  "tags": [
    "2026 기술 실습",
    "지식 그래프 실습",
    "Star 실습",
    "스타 실습",
    "Obsidian",
    "obsidianmd/obsidian-skills"
  ],
  "domains": [
    "ai"
  ],
  "definition": "JSON Canvas는 카드의 위치와 카드 사이의 연결을 따로 기록하는 형식으로, 연결의 시작과 끝은 카드 ID로 정합니다.",
  "summary": "기초 개념을 왼쪽에 놓았다고 해서 자동으로 선행 관계가 생기지는 않습니다. 어떤 방향으로 무엇을 뜻하는 선을 그을지 먼저 정해 보세요.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "graph"
    },
    {
      "type": "related",
      "id": "graph-representation"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Obsidian Skills",
      "url": "https://github.com/obsidianmd/obsidian-skills",
      "checked": "2026-12-12",
      "scope": "제공하는 스킬 중 json-canvas와 obsidian-markdown의 역할"
    },
    {
      "title": "JSON Canvas 1.0",
      "url": "https://jsoncanvas.org/spec/1.0/",
      "checked": "2026-12-12",
      "scope": "노드 id와 위치, 간선 fromNode·toNode 및 끝 표시와 label"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "의미 검색 카드 s의 선행 개념이 임베딩 e라면 선행에서 후속으로 가는 연결의 양 끝을 어떻게 기록할까요? 두 카드의 위치를 교환하면요?",
    "answer": "fromNode는 e, toNode는 s로 기록합니다. 좌표를 바꿔도 연결 ID와 방향은 그대로입니다."
  }
}
---

Obsidian Skills의 json-canvas 설명을 따라 종이에 카드 세 장을 그려 봅시다. a는 트리, b는 데이터베이스 인덱스, c는 B 트리 인덱스입니다. 여기서는 기초에서 다음에 읽을 개념 쪽으로 화살표를 그립니다.

연결 두 개의 fromNode와 toNode를 각각 a와 c, b와 c로 적습니다. 끝에는 화살표를 표시하고 label에 ‘선행’이라고 적습니다. ‘선행’은 우리가 정한 학습 규칙입니다.

b 카드를 c의 오른쪽으로 옮겨도 위치만 바뀝니다. 선이 참조하는 ID가 같으므로 어느 쪽을 먼저 읽을지는 달라지지 않습니다. 선의 양 끝을 바꾸면 뜻이 달라집니다.

같은 글을 다른 분야에서도 참조할 때는 먼저 기존 카드 ID를 찾으세요. 제목만 같은 카드를 하나 더 만들면 두 곳에 복습 메모가 나뉠 수 있습니다. 이 연습은 파일 형식을 읽는 예시입니다.
