---
{
  "id": "retrieval-augmented-generation",
  "name": "검색 증강 생성(RAG)",
  "aliases": [
    "Retrieval-Augmented Generation",
    "RAG",
    "검색증강생성",
    "검색 증강 생성"
  ],
  "tags": [
    "근거 문서",
    "문서 검색",
    "답변 생성"
  ],
  "domains": [
    "ai"
  ],
  "definition": "검색 증강 생성은 질문과 관련된 자료를 검색하고 그 내용을 언어 모델이 답을 만드는 데 활용하는 방식입니다.",
  "summary": "저장 요청을 다시 보내도 되는지 묻는다면 먼저 해당 서비스의 재전송 규칙을 찾습니다. 필요한 조항을 찾았는지와 답변이 그 조항의 조건을 지켰는지를 나누어 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "document-chunking"
    },
    {
      "type": "related",
      "id": "semantic-search"
    },
    {
      "type": "related",
      "id": "http-idempotency"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Lewis 등 · Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
      "url": "https://arxiv.org/abs/2005.11401",
      "checked": "2026-12-12",
      "scope": "초록에서 모델에 학습된 지식과 외부 문서 검색을 결합하는 기본 구조"
    },
    {
      "title": "LangChain · Retrieval",
      "url": "https://docs.langchain.com/oss/python/deepagents/retrieval",
      "checked": "2026-12-12",
      "scope": "2-step RAG의 검색 후 생성 순서와 검색 품질·답변 근거의 구분"
    },
    {
      "title": "RAGFlow · README",
      "url": "https://github.com/infiniflow/ragflow",
      "checked": "2026-12-12",
      "scope": "Grounded citations with reduced hallucinations 절에서 참고 자료와 답변 인용을 추적하는 기능"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "가상 서비스의 안내문은 ‘요청 번호와 평가가 모두 같을 때만 기존 결과를 돌려주고 이력을 추가하지 않는다’고 합니다. 검색이 문의처만 가져온 경우와, 이 규칙을 가져왔는데 답변이 ‘번호만 같으면 된다’인 경우에 각각 어느 단계부터 점검해야 할까요?",
    "answer": "문의처만 가져왔다면 검색 단계에서 필요한 조항을 놓쳤습니다. 조항을 전달했는데 평가 일치 조건이 사라졌다면 답변 생성 단계를 점검합니다. 근거에 따르면 번호와 평가가 모두 같아야 합니다."
  }
}
---

복습을 저장했는데 응답이 오지 않습니다. ‘같은 요청을 다시 보내도 될까’라는 질문에 답하려면 해당 서비스가 중복을 어떻게 처리하는지 알아야 합니다. 가상의 안내문을 검색한 다음 답을 만드는 두 단계로 살펴봅시다.

먼저 검색 단계에서 안내문 중 관련 있는 부분을 찾습니다. ‘요청 번호와 평가가 모두 같을 때만 기존 결과를 돌려주고 이력을 추가하지 않는다’는 조항이 나왔다고 합시다. 검색한 조항을 질문과 함께 언어 모델에 줍니다.

다음은 생성 단계입니다. ‘같은 번호로 같은 평가를 다시 보내면 이력이 추가되지 않습니다’처럼 조항을 질문에 맞게 풀어 쓸 수 있습니다. 오픈소스 RAGFlow처럼 답변에서 인용한 자료를 따라갈 수 있으면 두 조건이 모두 남았는지 원문과 비교하기 쉽습니다.

기대와 다른 답이 나오면 검색한 자료부터 읽어 보세요. 문의처만 검색됐다면 모델에 건넨 자료에는 규칙이 없습니다. 원래 안내문에 있는 규칙을 왜 찾지 못했는지 살펴봅니다. 반면 조항이 정확히 전달됐는데 ‘번호만 같으면 된다’고 답했다면 생성 과정에서 평가 조건이 빠졌습니다. 이때는 검색 결과를 늘리는 것만으로 문제가 해결된다고 보기 어렵습니다.
