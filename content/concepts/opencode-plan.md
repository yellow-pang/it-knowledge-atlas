---
{
  "id": "opencode-plan",
  "name": "OpenCode의 계획과 구현 역할",
  "aliases": [
    "OpenCode Plan",
    "OpenCode Build",
    "오픈코드"
  ],
  "tags": [
    "2026 기술 실습",
    "에이전트 도구 실습",
    "Star 실습",
    "스타 실습",
    "OpenCode",
    "anomalyco/opencode"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "OpenCode의 Plan과 Build는 변경을 조사하고 계획하는 일과 실제 파일을 수정하는 일을 나눠 맡는 기본 에이전트입니다.",
  "summary": "회상 화면의 버튼이 작다는 제보를 받았습니다. 먼저 어느 화면과 폭에서 문제가 생기는지 정하면 구현 뒤에도 같은 조건으로 비교할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "acceptance-criteria"
    },
    {
      "type": "related",
      "id": "agent-loop"
    },
    {
      "type": "related",
      "id": "openspec-change"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "OpenCode · Agents",
      "url": "https://opencode.ai/docs/agents/",
      "checked": "2026-12-12",
      "scope": "기본 Plan과 Build 역할, 계획 파일 작성과 셸 명령의 권한 구분"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "목록이 길 때만 버튼이 가려집니다. Plan에서 어떤 조건을 남기고 Build 뒤 무엇을 확인할까요?",
    "answer": "화면 폭과 긴 목록을 만드는 입력, 선택 순서를 적습니다. 변경 후 같은 조건에서 버튼을 찾아 누르고 결과 화면까지 도달하는지 확인합니다."
  }
}
---

개념 지도를 열면 버튼이 보이지 않는다는 제보가 있습니다. 먼저 Plan에서 재현 순서, 영향받는 화면, 수정 후 통과해야 할 조건을 정리합니다. 예를 들어 폭 320픽셀에서 점을 선택한 뒤 글 읽기 버튼까지 도달할 수 있어야 합니다.

기본 Plan은 일반 프로젝트 파일을 직접 고치지 않고 조사합니다. 요청 시 계획 파일을 쓸 수 있고 셸 명령에는 권한 설정이 적용됩니다. 모든 동작을 차단하는 격리 환경으로 보면 안 됩니다.

Build는 파일을 바꾸는 구현 단계에 쓸 수 있습니다. 변경을 마친 뒤 같은 폭과 같은 개념에서 다시 시험하고 키보드만으로도 버튼에 도달할 수 있는지 봅니다.

계획에 ‘모바일 개선’만 남기면 결과를 판정하기 어렵습니다. 화면 크기와 조작, 관찰할 결과를 한 묶음으로 기록하세요.
