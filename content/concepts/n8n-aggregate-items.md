---
{
  "id": "n8n-aggregate-items",
  "name": "n8n Aggregate로 항목 모으기",
  "aliases": [
    "Aggregate node",
    "All Item Data",
    "Individual Fields"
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
  "definition": "Aggregate는 여러 입력 항목에서 특정 필드의 값만 모으거나 항목들을 하나의 목록으로 묶는 n8n 노드입니다.",
  "summary": "오늘 읽을 제목만 모을 때와 제목을 누르면 정확한 글로 이동해야 할 때는 보관할 자료의 모양이 다릅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "n8n-split-out"
    },
    {
      "type": "related",
      "id": "n8n-merge-fields"
    },
    {
      "type": "related",
      "id": "group-transform"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "n8n · Aggregate",
      "url": "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.aggregate/",
      "checked": "2026-12-12",
      "scope": "Individual Fields와 All Item Data, Specified Fields로 남길 필드 선택"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "제목이 같은 두 글을 목록으로 전달하면서 개인 메모는 빼려 합니다. 어떤 방식과 필드를 고를까요?",
    "answer": "All Item Data에서 Specified Fields를 선택해 각 항목의 ID와 제목만 모읍니다. 제목만 모으면 동일한 두 글을 구분할 근거가 사라집니다."
  }
}
---

연습 결과에 ID가 a와 b인 두 글이 있습니다. 제목은 둘 다 ‘색인’이고 내부 메모는 서로 다릅니다. 다음 화면에는 제목을 보여 주고 선택한 글의 ID를 넘겨야 합니다.

Individual Fields로 제목만 모으면 ‘색인’ 두 개가 든 목록이 됩니다. 제목을 나열할 수는 있지만 그 값만으로 어느 글을 눌렀는지 알기 어렵습니다.

All Item Data를 선택하고 Specified Fields로 ID와 제목만 포함하면 두 필드가 한 항목 안에 남습니다. 제목이 같아도 a와 b를 구분하고 내부 메모는 제외할 수 있습니다.

표시 화면을 만들기 전에 출력 항목 하나를 읽어 보세요. 다음 단계가 글 하나를 다시 찾는다면 제목을 모으는 일만으로는 부족합니다.
