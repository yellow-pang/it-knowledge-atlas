---
{
  "id": "n8n-merge-fields",
  "name": "n8n Merge의 위치와 일치 필드",
  "aliases": [
    "Matching Fields",
    "Merge by Position"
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
  "definition": "Merge는 두 입력의 같은 위치에 있는 항목을 합치거나 지정한 필드 값이 맞는 항목을 찾아 합칠 수 있는 n8n 노드입니다.",
  "summary": "목록 길이가 같아도 순서가 다르면 첫 번째끼리 묶는 순간 다른 글의 평가가 붙습니다. 두 입력에 공통으로 남긴 식별자를 찾아보세요.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "merge-cardinality"
    },
    {
      "type": "related",
      "id": "n8n-split-out"
    },
    {
      "type": "related",
      "id": "sql-join"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "n8n · Merge",
      "url": "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.merge/",
      "checked": "2026-12-12",
      "scope": "Combine의 Position, Matching Fields 및 Keep Matches 동작"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 사례와 회상 과제를 작성하고 명시한 범위를 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "왼쪽은 A, B 순서이고 오른쪽은 B의 점수 4, A의 점수 9 순서입니다. 위치와 ID로 합치면 A의 점수는 각각 얼마인가요?",
    "answer": "위치로 합치면 첫 점수 4가 붙습니다. ID가 같은 항목끼리 합치면 A의 실제 점수 9가 붙습니다."
  },
  "comparisonTable": {
    "caption": "순서가 바뀐 평가 결과",
    "columns": [
      "기준",
      "글 A",
      "글 B"
    ],
    "rows": [
      [
        "위치",
        "어려움",
        "기억남"
      ],
      [
        "개념 ID",
        "기억남",
        "어려움"
      ]
    ]
  }
}
---

글 목록의 글ID는 A, B 순서이고 평가 결과의 평가대상ID는 B, A 순서입니다. B는 어려움, A는 기억남입니다. 처리 시간이 달라 순서가 뒤집혔습니다.

Combine의 Position은 위치를 기준으로 묶습니다. 첫 글 A 옆에는 첫 평가인 B의 어려움이 붙습니다. 결과가 두 줄이라는 사실만으로 짝이 맞는지 알 수 없습니다.

Matching Fields에서 Fields To Match Have Different Names를 켜고 글ID와 평가대상ID를 대응시킵니다. Keep Matches로 양쪽에 있는 항목을 남깁니다. 그러면 A에는 기억남, B에는 어려움이 연결됩니다.

이 예시는 입력마다 각 ID가 한 번만 등장합니다. 여러 시도의 결과를 함께 다룬다면 개념 ID만으로는 한 시도를 특정할 수 없습니다. 시도 번호까지 확인하거나 먼저 원하는 시도를 고르세요.
