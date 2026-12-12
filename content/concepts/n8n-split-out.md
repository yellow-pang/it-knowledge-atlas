---
{
  "id": "n8n-split-out",
  "name": "n8n Split Out으로 목록 펼치기",
  "aliases": [
    "Split Out",
    "n8n 워크플로"
  ],
  "tags": [
    "2026 기술 실습",
    "데이터 자동화 실습",
    "Star 실습",
    "스타 실습",
    "n8n",
    "n8n-io/n8n"
  ],
  "domains": [
    "data-engineering"
  ],
  "definition": "Split Out은 한 입력 항목 안의 목록을 원소별 항목으로 펼치면서 필요한 바깥 필드를 함께 남길 수 있는 n8n 노드입니다.",
  "summary": "저장소 세 개를 한 번에 받아도 설명은 하나씩 붙여야 합니다. 목록을 펼칠 때 어느 묶음에서 왔는지를 함께 남겨 보세요.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "list-explode"
    },
    {
      "type": "related",
      "id": "json-flattening"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "n8n · Split Out",
      "url": "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitout/",
      "checked": "2026-12-12",
      "scope": "목록 필드를 항목으로 분리할 때 Include에서 함께 보존할 필드를 선택하는 방식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "묶음 7에는 A와 B, 묶음 8에는 A가 있습니다. 각각 펼치면 몇 항목이고 두 A를 나중에 구분하려면 무엇을 남길까요?",
    "answer": "모두 세 항목입니다. 원소의 식별자 외에 묶음 번호를 함께 보존하면 7의 A와 8의 A를 구분할 수 있습니다."
  }
}
---

연습용 입력 한 건에 묶음 번호 7, 작성자 메모, 프로젝트 목록 A·B·C가 있습니다. 다음 작업은 프로젝트 하나를 받아 주제를 붙이는 일입니다.

Split Out에서 펼칠 대상으로 프로젝트 목록을 고릅니다. 하나의 입력이 A, B, C를 각각 담은 세 항목으로 바뀝니다. 각 항목에는 원소가 하나씩 들어갑니다.

묶음별로 다시 정리하려면 Include에서 Selected Other Fields를 선택하고 묶음 번호를 지정합니다. 세 항목에 7이 따라가며 작업에 불필요한 작성자 메모는 제외할 수 있습니다.

다른 묶음에도 A가 있을 수 있습니다. 어떤 묶음의 A인지 구분하려면 다음 단계에서 묶음 번호와 프로젝트 식별자를 함께 사용하세요.
