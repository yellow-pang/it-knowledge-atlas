---
{
  "id": "agent-skill-loading",
  "name": "Agent Skills의 단계별 문서 읽기",
  "aliases": [
    "SKILL.md",
    "Agent Skills",
    "progressive disclosure"
  ],
  "tags": [
    "2026 기술 실습",
    "에이전트 도구 실습",
    "Star 실습",
    "스타 실습",
    "Agent Skills",
    "anthropics/skills"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "에이전트 스킬은 반복할 절차를 한 폴더에 담고 이름과 설명, 작업 지시, 참고 자료 순서로 필요한 내용을 읽게 하는 형식입니다.",
  "summary": "서른 가지 점검표를 매번 전부 읽으면 질문에 쓸 공간이 줄어듭니다. 먼저 어떤 일에 쓰는지 알리고 해당하는 절차만 펼치도록 구성합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "context-window"
    },
    {
      "type": "related",
      "id": "codex-agents-md"
    },
    {
      "type": "compare",
      "id": "model-context-protocol"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Anthropic · Skills",
      "url": "https://github.com/anthropics/skills",
      "checked": "2026-12-12",
      "scope": "스킬 디렉터리와 SKILL.md로 구성한 반복 작업 사례"
    },
    {
      "title": "Agent Skills · Specification",
      "url": "https://agentskills.io/specification",
      "checked": "2026-12-12",
      "scope": "필수 name과 description, 활성화 시 본문과 필요할 때만 읽는 보조 파일"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 스킬 모두 ‘검토용’이라고만 적혀 있어 엉뚱한 절차를 선택합니다. 어느 항목을 먼저 고치고 긴 사례는 어디에 둘까요?",
    "answer": "description에 언제 어떤 자료를 무엇과 대조하는지 적습니다. SKILL.md 본문에는 절차를 두고 긴 사례는 필요한 경우에 읽는 참고 파일로 분리합니다."
  }
}
---

학습 노트 출처를 확인하는 절차와 화면 사진을 확인하는 절차를 각각 만든다고 합시다. 둘 다 설명에 ‘자료 정리’라고만 쓰면 어떤 절차를 선택해야 할지 판단하기 어렵습니다.

Agent Skills 규격은 SKILL.md 앞부분에 name과 description을 둡니다. 출처용 설명에 ‘개념 글의 링크와 확인 날짜가 원자료에 맞는지 점검할 때 사용’이라고 쓰면 자료와 목적이 드러납니다.

스킬을 선택한 뒤에는 본문의 작업 순서를 읽습니다. 드물게 필요한 긴 사례는 참고 파일로 분리해 필요할 때만 확인하도록 연결합니다. 이 구조를 점진적 공개라고 합니다.

MCP는 외부 도구나 자료를 연결하는 데 쓸 수 있습니다. 예를 들어 문서를 읽어 오는 도구가 있어도 어느 문장까지 원자료와 비교할지는 작업 절차에서 따로 정해야 합니다.
