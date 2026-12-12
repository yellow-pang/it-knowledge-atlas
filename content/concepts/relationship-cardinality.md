---
{
  "id": "relationship-cardinality",
  "name": "개체 관계의 최소·최대 참여 수",
  "aliases": [
    "관계 카디널리티",
    "Relationship cardinality",
    "까마귀발 표기법"
  ],
  "tags": [
    "ERD",
    "선택 참여",
    "필수 참여",
    "일대다",
    "정보처리기사 학습",
    "SQLD 학습"
  ],
  "domains": [
    "database"
  ],
  "definition": "관계의 최소·최대 참여 수는 한쪽의 대상 하나에 다른 쪽 대상이 몇 개까지 연결될 수 있고 최소 몇 개가 필요한지를 나타냅니다.",
  "summary": "회원 한 명에게는 신청이 한 건도 없을 수 있습니다. 반대로 신청 한 건에는 반드시 회원 한 명이 있어야 합니다. 같은 연결을 바라봐도 출발하는 쪽에 따라 답이 다릅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "data-entity"
    },
    {
      "type": "related",
      "id": "foreign-key"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Mermaid · Entity Relationship Diagrams",
      "url": "https://mermaid.js.org/syntax/entityRelationshipDiagram.html",
      "checked": "2026-12-12",
      "scope": "Relationships and Cardinality에서 양 끝의 표기, 최소·최대 수와 0개 이상 및 정확히 1개의 구별"
    },
    {
      "title": "PostgreSQL 18 · 5.5 Constraints",
      "url": "https://www.postgresql.org/docs/18/ddl-constraints.html",
      "checked": "2026-12-12",
      "scope": "5.5.2와 5.5.5에서 필수 외래 키 열과 참조 대상의 존재 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 예시, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "직원 한 명은 부서 하나에만 속하며 모든 직원은 부서가 있어야 합니다. 새 부서에는 직원이 없을 수도 있고 인원 상한은 없습니다. 두 방향의 최소·최대 수는 무엇인가요? 직원을 배치한 뒤에만 부서를 등록해야 할까요?",
    "answer": "직원 한 명에 부서는 정확히 하나입니다. 부서 하나에 직원은 0명 이상입니다. 직원이 없어도 부서부터 등록할 수 있습니다."
  },
  "comparisonTable": {
    "caption": "회원과 신청의 관계를 읽는 두 방향",
    "columns": [
      "고정할 대상",
      "셀 대상",
      "허용 범위"
    ],
    "rows": [
      [
        "회원 한 명",
        "신청",
        "0건 이상"
      ],
      [
        "신청 한 건",
        "회원",
        "정확히 1명"
      ]
    ]
  }
}
---

회원과 신청을 연결한 그림을 보며 “일대다 관계네요”라고 말했습니다. 이 말만 듣고 신청 내역이 없는 회원의 가입을 허용해도 될까요? ‘다’ 쪽의 최소 개수가 아직 빠져 있습니다.

먼저 회원 한 명을 고정합니다. 가입만 하고 강좌를 고르지 않았으면 신청은 0건이고 여러 강좌에 신청하면 여러 건입니다. 이 학원에서는 회원당 신청 횟수에 상한을 두지 않습니다.

이제 신청 한 건을 고정합니다. 여기서 회원 번호는 학원 전체에서 유일합니다. 비회원 신청이나 공동 신청은 받지 않는다면 연결될 회원은 최소 한 명, 최대 한 명입니다. 신청 표의 회원 번호에 필수 입력 조건과 회원을 가리키는 외래 키를 함께 두면 이 규칙을 검사할 수 있습니다.

Mermaid의 개체 관계도에서 회원 쪽 끝에 붙은 두 세로선은 정확히 한 명을 뜻합니다. 신청 쪽 끝의 동그라미와 세 갈래 표시는 0건 이상을 뜻합니다.
