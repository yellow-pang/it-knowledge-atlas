---
{
  "id": "sqlite-without-rowid",
  "name": "기본 키로 저장하는 WITHOUT ROWID",
  "aliases": [
    "SQLite WITHOUT ROWID"
  ],
  "tags": [
    "SQLite",
    "복합 키"
  ],
  "domains": [
    "database"
  ],
  "definition": "WITHOUT ROWID는 SQLite에서 별도 ROWID를 두지 않고 선언한 기본 키를 중심으로 행을 저장하게 하는 테이블 옵션입니다.",
  "summary": "문자열이나 복합 키로 작은 행을 자주 찾을 때 별도 키 색인과 행 저장 구조에 같은 값이 중복되는 비용을 줄일 수 있습니다. 키와 행 크기에 따라 이점은 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sqlite-rowid"
    },
    {
      "type": "related",
      "id": "database-index"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://sqlite.org/withoutrowid.html",
      "title": "SQLite · withoutrowid",
      "scope": "WITHOUT ROWID의 기본 키 중심 저장 구조와 복합 키 및 적용 한계",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "기존 앱이 저장 직후 내부 행 번호를 받아 후속 처리합니다. WITHOUT ROWID로 바꾸기 전에 무엇을 확인해야 할까요?",
    "answer": "새 표에는 내부 행 번호가 없습니다. 후속 처리가 명시적인 기본 키를 전달받도록 바꿀 수 있는지 점검해야 합니다."
  }
}
---

번역 사전에서 언어 코드와 단어를 합쳐 기본 키로 씁니다. 같은 단어라도 언어가 다르면 다른 뜻을 저장합니다. 한국어의 눈을 찾을 때는 두 값을 함께 사용합니다.

일반 ROWID 테이블에 이 복합 키를 선언하면 보통 별도 고유 인덱스에서 키를 찾아 ROWID를 얻고 그 번호로 본문을 찾습니다. WITHOUT ROWID에서는 복합 기본 키로 구성한 트리에서 행을 찾을 수 있습니다.

이 방식은 기본 키를 명시해야 하며 키를 이루는 각 열은 NULL을 허용하지 않습니다. ROWID에 기대는 자동 번호 부여나 마지막 삽입 번호 처리도 그대로 사용할 수 없습니다.

모든 행에 긴 본문이 포함되거나 기본 키가 정수 하나라면 효과가 다를 수 있습니다. 실제 사전 크기와 자주 사용하는 조회로 두 구조의 용량과 시간을 비교합니다.
