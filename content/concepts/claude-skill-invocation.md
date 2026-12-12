---
{
  "id": "claude-skill-invocation",
  "name": "Claude Code 스킬의 호출 방식",
  "aliases": [
    "Claude Code",
    "클로드 코드",
    "disable-model-invocation",
    "슬래시 명령"
  ],
  "tags": [
    "2026 기술 실습",
    "에이전트 도구 실습",
    "Star 실습",
    "스타 실습",
    "Claude Code",
    "anthropics/claude-code"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "Claude Code에서 스킬을 직접 호출할지 모델도 상황에 따라 호출하게 할지 설정할 수 있습니다.",
  "summary": "문장을 교정하는 절차와 최종본을 만들기 시작하는 절차는 쓰는 시점이 다릅니다. 사용자가 명시해야 시작할 일을 먼저 골라 보세요.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "agent-skill-loading"
    },
    {
      "type": "related",
      "id": "agent-interrupt"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Claude Code · Extend Claude with skills",
      "url": "https://code.claude.com/docs/en/skills",
      "checked": "2026-12-12",
      "scope": "사용자의 직접 호출과 disable-model-invocation 설정으로 모델의 자율 호출을 제한하는 방식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "질문만 했을 때 주간 노트 스킬을 임의로 실행하지 않게 하려면 어떤 설정을 확인하나요? 다른 파일 변경도 모두 막히나요?",
    "answer": "disable-model-invocation을 true로 설정하고 직접 호출 가능 여부를 확인합니다. 그 스킬의 자율 호출을 제한하며 다른 파일 작업의 권한은 별개입니다."
  }
}
---

‘주간 노트를 어떻게 만들지 설명해 줘’라는 질문만으로 이번 주 최종본까지 만들어 버리면 초안과 확정본을 구분하기 어렵습니다. 먼저 설명을 듣는 단계와 작업을 시작하는 단계를 나눕니다.

사용자가 직접 부를 수 있는 스킬 이름이 weekly-note라면 /weekly-note로 실행을 요청할 수 있습니다. Claude Code의 스킬 설정에서 disable-model-invocation을 true로 지정하면 모델이 스스로 그 스킬을 호출하는 것을 막습니다.

이 설정이 제어하는 대상은 해당 스킬의 호출입니다. 파일을 변경하는 모든 작업에 대한 접근 권한을 정하는 기능으로 해석하면 안 됩니다.

연습용으로 결과를 텍스트로만 돌려주는 절차를 만들어 설명 요청과 명시적 호출을 구분해 보세요. 어떤 상황에 자동으로 선택해도 좋은지도 함께 적습니다.
