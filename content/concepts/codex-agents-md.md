---
{
  "id": "codex-agents-md",
  "name": "Codex의 AGENTS.md 적용 범위",
  "aliases": [
    "AGENTS.md",
    "AGENTS.override.md",
    "코덱스"
  ],
  "tags": [
    "2026 기술 실습",
    "에이전트 도구 실습",
    "Star 실습",
    "스타 실습",
    "Codex",
    "openai/codex"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "Codex의 AGENTS.md는 프로젝트나 특정 폴더에서 작업할 때 반복 적용할 지침을 담는 파일입니다.",
  "summary": "저장소 공통 규칙과 문서 폴더의 작성 규칙을 나눠 봅시다. 어느 폴더에서 작업을 시작하는지에 따라 함께 읽히는 안내가 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "git-commit"
    },
    {
      "type": "related",
      "id": "agent-loop"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OpenAI · Custom instructions with AGENTS.md",
      "url": "https://developers.openai.com/codex/guides/agents-md/",
      "checked": "2026-12-12",
      "scope": "프로젝트 루트부터 현재 작업 폴더까지의 탐색, 같은 위치의 override 우선순위와 합치는 순서"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "루트에는 공통 규칙이 있고 docs에는 AGENTS.md와 AGENTS.override.md가 모두 비어 있지 않습니다. docs에서 시작할 때 어떤 프로젝트 지침을 읽을까요?",
    "answer": "루트의 공통 지침에 docs의 AGENTS.override.md를 이어 읽습니다. 같은 폴더의 AGENTS.md까지 함께 합치지 않습니다."
  }
}
---

저장소 루트에 ‘학습 기록 예시는 가상 값 사용’, docs 폴더에 ‘메뉴 이름은 화면과 같은 한국어로 표기’라고 적었다고 합시다. 두 지침은 동시에 지킬 수 있습니다.

Codex는 프로젝트 지침을 구성할 때 루트부터 현재 작업 폴더까지 내려가며 합칩니다. docs에서 시작하면 두 규칙을 함께 읽습니다. 루트에서 시작할 때 하위의 모든 지침이 처음부터 포함된다고 기대하면 안 됩니다.

같은 폴더에 내용이 있는 AGENTS.override.md와 AGENTS.md가 함께 있다면 전자가 우선합니다. 폴더마다 선택한 지침은 위에서 아래 순서로 합치므로 구체적인 규칙이 공통 규칙을 보완할 수 있습니다.

어떤 작업에서든 필요한 규칙은 공통 위치에 둡니다. 반면 한 종류의 작업에서만 쓰는 긴 점검표는 별도 절차로 나누고 시작 위치별로 어떤 규칙이 읽히는지 확인하세요.
