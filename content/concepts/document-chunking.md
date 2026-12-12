---
{
  "id": "document-chunking",
  "name": "문서 분할",
  "aliases": [
    "Document Chunking",
    "Chunking",
    "청킹",
    "문서분할"
  ],
  "tags": [
    "문단 경계",
    "겹침",
    "검색 단위"
  ],
  "domains": [
    "ai"
  ],
  "definition": "문서 분할은 긴 글에서 필요한 부분을 따로 찾아 쓸 수 있도록 글을 작은 단위로 나누는 작업입니다.",
  "summary": "한 문장씩 자르면 답에 필요한 조건과 결론이 떨어질 수 있습니다. 함께 읽어야 하는 문장을 한 조각에 두거나 이웃 조각의 일부를 겹쳐 조건을 남길 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "context-window"
    },
    {
      "type": "related",
      "id": "lexical-search"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "LangChain · Recursive text splitter",
      "url": "https://docs.langchain.com/oss/python/integrations/splitters/recursive_text_splitter",
      "checked": "2026-12-12",
      "scope": "구분자 순서, chunk_size의 측정 단위와 chunk_overlap이 분할 경계에서 하는 역할"
    },
    {
      "title": "LangChain · Retrieval",
      "url": "https://docs.langchain.com/oss/python/deepagents/retrieval",
      "checked": "2026-12-12",
      "scope": "문서를 별도로 검색할 수 있고 문맥 창에 들어가는 크기로 나누는 단계"
    },
    {
      "title": "RAGFlow · README",
      "url": "https://github.com/infiniflow/ragflow",
      "checked": "2026-12-12",
      "scope": "Template-based chunking과 Grounded citations 절의 분할 방식 선택과 시각적 검토"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "안내문의 ①은 제목, ②는 중복 처리 조건, ③은 ‘이때 이력이 늘지 않습니다’, ④는 문의처입니다. [①, ②]와 [③, ④] 중 뒤 조각만 가져오면 무엇이 빠지나요? 조각당 두 항목 이내에서 조건과 결론을 함께 찾게 하려면 어떻게 나눌까요?",
    "answer": "‘이때’가 가리키는 ②의 조건이 빠집니다. [①], [②, ③], [④]처럼 경계를 옮기거나 [①, ②], [②, ③], [③, ④]처럼 한 항목씩 겹치면 ②와 ③이 함께 든 조각이 생깁니다."
  }
}
---

복습 저장 안내문에 네 항목이 있습니다. ①은 ‘재전송 안내’라는 제목입니다. ②에는 ‘이미 저장된 평가를 같은 요청 번호와 같은 내용으로 다시 보냈다고 합시다’, ③에는 ‘이때 이력이 늘지 않습니다’라고 적혀 있습니다. ④에는 문의처가 적혀 있습니다.

앞에서부터 두 항목씩 자르면 [①, ②]와 [③, ④]가 됩니다. 이력이 늘어나는지 검색해 뒤 조각만 읽으면 ‘이때’가 무슨 뜻인지 모릅니다. 새로 평가해도 이력이 늘지 않는다고 오해할 수 있습니다.

제목과 문의처를 각각 떼어 내고 [②, ③]을 한 조각으로 두면 조건과 결론을 한꺼번에 찾을 수 있습니다. 길이를 일정하게 유지하려면 [①, ②], [②, ③], [③, ④]처럼 한 항목씩 겹치는 방법도 있습니다. 대신 두 조각이 세 조각으로 늘고 일부 내용이 반복됩니다.

오픈소스 RAGFlow에서는 분할한 결과를 눈으로 살펴볼 수 있습니다. 실제로는 글자나 토큰 수 같은 길이 기준과 함께, 검색 결과에서 한 조각만 꺼내 읽어도 중요한 조건이 보이는지 확인하세요.
