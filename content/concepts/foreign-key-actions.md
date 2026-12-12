---
{
  "id": "foreign-key-actions",
  "name": "외래 키의 삭제 규칙",
  "aliases": [
    "참조 동작",
    "ON DELETE",
    "Referential action"
  ],
  "tags": [
    "RESTRICT",
    "CASCADE",
    "SET NULL",
    "정보처리기사 학습"
  ],
  "domains": [
    "database"
  ],
  "definition": "외래 키의 삭제 규칙은 다른 행이 가리키고 있는 대상을 삭제하려 할 때 그 삭제와 참조하는 행을 어떻게 처리할지 정합니다.",
  "summary": "회원에게 신청 기록이 남아 있을 때 회원 삭제를 막을 수도 있고, 관련 신청까지 지울 수도 있고, 신청의 회원 번호만 비울 수도 있습니다. 먼저 무엇을 보존해야 하는지 결정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "foreign-key"
    },
    {
      "type": "related",
      "id": "sql-null"
    },
    {
      "type": "related",
      "id": "sql-changes"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 5.5 Constraints",
      "url": "https://www.postgresql.org/docs/18/ddl-constraints.html",
      "checked": "2026-12-12",
      "scope": "5.5.5에서 ON DELETE RESTRICT·CASCADE·SET NULL의 동작과 다른 제약의 적용"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 예시, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "프로젝트마다 댓글이 있고, 각 댓글의 작성자 번호는 비워 둘 수 있습니다. 프로젝트를 삭제하면 소속 댓글도 사라지고 작성자가 탈퇴해도 댓글은 남아야 합니다. 두 외래 키에는 각각 어떤 삭제 규칙을 쓸 수 있을까요?",
    "answer": "프로젝트를 가리키는 외래 키에는 ON DELETE CASCADE를 둡니다. 작성자를 가리키는 외래 키에는 ON DELETE SET NULL을 두면 작성자 행을 삭제해도 댓글을 남길 수 있습니다."
  },
  "comparisonTable": {
    "caption": "회원 번호를 비울 수 있고 다른 제약이 없을 때",
    "columns": [
      "규칙",
      "회원 7번",
      "관련 신청 두 건"
    ],
    "rows": [
      [
        "RESTRICT",
        "남음",
        "7번 유지"
      ],
      [
        "CASCADE",
        "삭제",
        "함께 삭제"
      ],
      [
        "SET NULL",
        "삭제",
        "회원 번호만 비움"
      ]
    ]
  }
}
---

회원 7번을 가리키는 신청이 두 건 있습니다. 다른 제약은 모두 만족한다고 할 때, 회원 행을 지우면 두 신청은 어떻게 될까요? 답은 신청 표의 외래 키에 지정한 삭제 규칙에 달려 있습니다.

PostgreSQL에서 ON DELETE RESTRICT를 지정하면 두 신청이 7번을 가리키는 동안 회원 행을 지울 수 없습니다. 신청과 회원을 함께 보존해야 한다면 삭제 요청을 거절하고 사유를 알려 줄 수 있습니다.

ON DELETE CASCADE를 지정하면 회원 7번과 그 회원을 가리키는 두 신청이 함께 삭제됩니다. 다른 회원의 신청은 이 규칙의 영향을 받지 않습니다. 신청 하나만 지운 경우에는 이 규칙으로 회원이 지워지지 않습니다.

ON DELETE SET NULL은 두 신청을 남기고 각 신청의 회원 번호를 비웁니다. 다만 회원 번호가 필수라면 비울 수 없으므로 이 삭제는 실패합니다.
