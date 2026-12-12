---
{
  "id": "contextual-retrieval",
  "name": "문맥 보강 검색",
  "aliases": [
    "Contextual Retrieval",
    "Contextual Embeddings",
    "Contextual BM25"
  ],
  "tags": [
    "문서 조각",
    "검색 색인",
    "문맥 보강"
  ],
  "domains": [
    "ai"
  ],
  "definition": "문맥 보강 검색은 문서의 일부만 떼어 읽으면 빠지는 정보를 짧은 설명으로 덧붙여 조각별 검색 자료를 만드는 방법입니다.",
  "summary": "‘이 경우 최대 두 번까지 가능합니다’만 읽으면 대상을 알기 어렵습니다. 문서 제목과 앞 절을 확인해 ‘일반 도서의 대출 연장 횟수’라는 설명을 붙이면 검색어와 이 조각을 연결하기 쉬워집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "document-chunking"
    },
    {
      "type": "related",
      "id": "bm25"
    },
    {
      "type": "compare",
      "id": "query-rewriting"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Anthropic · Contextual Retrieval",
      "url": "https://www.anthropic.com/research/contextual-retrieval",
      "checked": "2026-12-12",
      "scope": "Contextual Embeddings와 Contextual BM25에서 문서 조각마다 배경 설명을 붙이는 순서"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "‘야간 열람실 이용 안내’ 중 ‘주말 입실’ 절을 나누자 ‘오후 5시까지 가능합니다’만 남았습니다. 검색용으로 어떤 정보를 보충할까요? ‘모든 요일의 퇴실은 오후 5시’라는 설명을 붙이면 왜 잘못되나요?",
    "answer": "‘야간 열람실의 주말 입실 마감’이라는 설명을 붙입니다. 모든 요일로 범위를 넓히고 입실을 퇴실로 바꾸면 원래 규칙과 다른 검색 결과가 만들어집니다. 원문과 보충 설명을 구별해 대조합니다."
  }
}
---

대출 규정집의 앞부분에는 일반 도서, 뒷부분에는 전자책 규정이 있습니다. 두 절 모두 ‘한 번에 세 권까지 가능합니다’라는 문장을 담고 있습니다. 이 문장만 두 개 꺼내 놓으면 어느 규정인지 구별하기 어렵습니다.

문서 전체와 조각의 위치를 함께 보고 각 조각 앞에 해당 절의 제목과 문장이 설명하는 조건을 짧게 붙입니다. 앞쪽에는 ‘일반 도서 동시 대출 한도’, 뒤쪽에는 ‘전자책 동시 대출 한도’라는 단서를 더합니다.

Anthropic의 문맥 보강 검색 사례에서는 모델로 각 조각에 대한 설명을 생성합니다. 이 설명을 조각 앞에 붙인 다음 임베딩을 만들거나 BM25에 쓸 단어 정보를 색인합니다. 사용자 질문이 들어오기 전에 할 수 있는 작업입니다.

두 번째 조각에 일반 도서라는 설명이 잘못 붙으면 검색이 오히려 엉킬 수 있습니다. 원래 조각과 출처 위치를 따로 남겨 두고, 답을 작성할 때는 생성한 설명이 해당 절의 실제 조건과 맞는지 확인합니다.
