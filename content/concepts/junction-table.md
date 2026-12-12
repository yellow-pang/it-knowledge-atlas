---
{
  "id": "junction-table",
  "name": "다대다 관계와 연결 테이블",
  "aliases": [
    "중간 테이블",
    "Junction table",
    "Associative entity"
  ],
  "tags": [
    "N:M",
    "관계 속성",
    "복합 기본 키",
    "정보처리기사 학습",
    "SQLD 학습"
  ],
  "domains": [
    "database"
  ],
  "definition": "연결 테이블은 두 대상 사이의 연결 한 건을 한 행으로 기록해 다대다 관계를 표현하는 표입니다.",
  "summary": "회원 한 명이 여러 강좌를 듣고 강좌 하나에도 여러 회원이 참여합니다. 각 신청에 회원 번호와 강좌 번호를 함께 적으면 회원별 강좌와 강좌별 명단을 같은 자료에서 찾을 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "relationship-cardinality"
    },
    {
      "type": "prerequisite",
      "id": "foreign-key"
    },
    {
      "type": "related",
      "id": "sql-join"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "IBM · What is an entity relationship diagram?",
      "url": "https://www.ibm.com/think/topics/entity-relationship-diagram",
      "checked": "2026-12-12",
      "scope": "Associative entity에서 두 개체 집합을 연결하면서 관계 자체의 속성을 기록하는 방식"
    },
    {
      "title": "PostgreSQL 18 · 5.5 Constraints",
      "url": "https://www.postgresql.org/docs/18/ddl-constraints.html",
      "checked": "2026-12-12",
      "scope": "5.5.5에서 외래 키 두 개와 두 열로 된 기본 키를 이용한 다대다 관계 구현"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 예시, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "작가 A는 책 1과 2를, 작가 B는 책 1을 집필했습니다. 같은 작가와 책의 연결은 한 번만 적습니다. 연결 표에는 어떤 세 행이 필요할까요? 책마다 달라지는 작가의 기여율은 어디에 둘까요?",
    "answer": "작가와 책을 각각 (A, 1), (A, 2), (B, 1)로 연결합니다. 기여율은 작가 한 명이나 책 한 권만으로 결정되지 않으므로 연결 행에 둡니다."
  }
}
---

이 예에서는 학원 전체에서 회원 번호가 겹치지 않습니다. 회원 7번은 그림반과 수영반에, 회원 8번은 그림반에 신청했습니다. 회원 표에 강좌 번호를 한 칸만 두면 7번의 두 강좌 중 하나가 빠집니다. 강좌 표에 회원 번호를 한 칸만 두어도 그림반의 두 회원을 담기 어렵습니다.

신청 표를 만들어 한 행에 회원 한 명과 개설 강좌 하나를 연결합니다. 그림반이 10번, 수영반이 20번이라면 (7, 10), (7, 20), (8, 10) 세 행이 생깁니다.

회원 번호와 강좌 번호에는 각각 원래 표의 키를 가리키는 외래 키를 둡니다. 한 회원이 같은 개설 강좌에 한 번만 신청할 수 있다면 두 열을 묶어 기본 키로 쓸 수 있습니다.

신청 시각은 어디에 적을까요? 회원 7번이 두 강좌에 신청한 시각도, 그림반에 두 회원이 신청한 시각도 다를 수 있습니다. 어느 연결인지를 알아야 한 시각을 정할 수 있으므로 신청 표에 둡니다.
