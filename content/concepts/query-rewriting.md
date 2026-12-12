---
{
  "id": "query-rewriting",
  "name": "검색 질의 재작성",
  "aliases": [
    "Query Rewriting",
    "질의 변환",
    "검색어 확장"
  ],
  "tags": [
    "RAG",
    "동의어",
    "제품 코드"
  ],
  "domains": [
    "ai"
  ],
  "definition": "검색 질의 재작성은 사용자가 찾는 뜻을 유지하면서 검색에 사용할 표현을 바꾸거나 보충하는 작업입니다.",
  "summary": "‘지금 빌린 책을 며칠 더 보고 싶어요’를 규정집의 표현인 ‘대출 기간 연장’으로 바꾸면 검색에 도움이 될 수 있습니다. 원래 질문의 식별자나 부정 조건을 빠뜨리면 전혀 다른 문서를 가져올 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "lexical-search"
    },
    {
      "type": "related",
      "id": "retrieval-augmented-generation"
    },
    {
      "type": "related",
      "id": "search-evaluation"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Microsoft Learn · Rewrite Queries with Semantic Ranker",
      "url": "https://learn.microsoft.com/en-us/azure/search/semantic-how-to-query-rewrite",
      "checked": "2026-12-12",
      "scope": "미리 보기 기능의 검색어 변형과 제품 코드 등 정확한 용어가 누락될 가능성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "‘기기 AX7에서만 소리가 안 납니다’를 ‘기기 소리 문제’로 바꿔 검색했습니다. 원래 조건 중 무엇이 사라졌나요? 검색 표현을 하나 제안하고 개선 여부를 확인할 방법도 말해 보세요.",
    "answer": "기기 코드 AX7과 소리가 아예 나지 않는 증상이 사라졌습니다. ‘AX7 무음 증상’처럼 두 단서를 보존할 수 있습니다. 원문과 변환문으로 각각 검색해 상위 결과에 AX7의 무음 해결 문서가 있는지 비교합니다."
  }
}
---

‘빌린 책을 좀 더 갖고 있어도 되나요?’로 검색했는데 원하는 규정이 나오지 않습니다. 안내문 제목은 ‘대출 기간 연장’이고 본문에도 ‘갖고 있다’는 말은 없습니다.

검색 전에 질문에 담긴 행동을 찾아 ‘대출 기간 연장 조건’이라는 짧은 질의를 만들 수 있습니다. 원래 문장과 바꾼 표현을 따로 검색해 두 결과를 후보로 삼는 방법도 있습니다.

그런데 질문이 ‘예약자가 있는 책도 더 빌릴 수 있나요?’라면 ‘예약자’가 결론을 가르는 단서일 수 있습니다. 이때는 ‘예약 도서 대출 연장 제한’처럼 예외 조건을 남겨야 합니다.

Microsoft의 질의 재작성 안내도 변환 과정에서 제품 코드 같은 정확한 표현이 사라질 수 있다고 설명합니다. 변환문이 자연스러운지에 더해, 예외 규정과 지정한 제품 문서가 실제로 상위에 오는지 비교해야 합니다.
