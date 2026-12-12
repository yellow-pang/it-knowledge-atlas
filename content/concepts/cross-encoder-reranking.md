---
{
  "id": "cross-encoder-reranking",
  "name": "교차 인코더 재정렬",
  "aliases": [
    "Cross-Encoder Reranking",
    "리랭커",
    "재순위화",
    "Reranker"
  ],
  "tags": [
    "Sentence Transformers",
    "RAGFlow",
    "검색 후보"
  ],
  "domains": [
    "ai"
  ],
  "definition": "교차 인코더 재정렬은 질문과 후보 문서를 한 쌍으로 모델에 넣어 관련성을 다시 평가하고 그 점수에 따라 후보 순서를 바꾸는 방법입니다.",
  "summary": "빠른 검색으로 후보를 줄인 뒤 질문의 어떤 조건을 각 문서가 충족하는지 더 자세히 비교합니다. 순위를 바꿀 수 있는 범위는 처음에 가져온 후보 안으로 제한됩니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "semantic-search"
    },
    {
      "type": "related",
      "id": "retrieval-augmented-generation"
    },
    {
      "type": "compare",
      "id": "reciprocal-rank-fusion"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Sentence Transformers · Retrieve & Re-Rank",
      "url": "https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html",
      "checked": "2026-12-12",
      "scope": "Re-Ranker 절의 질문·문서 쌍 평가, 검색 후보를 추려서 재정렬하는 이유"
    },
    {
      "title": "infiniflow/ragflow · README",
      "url": "https://github.com/infiniflow/ragflow",
      "checked": "2026-12-12",
      "scope": "설치 후 모델 공급자 설정에서 LLM, 임베딩 모델, 재정렬 모델을 등록하는 단계"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "검색기가 A, B, C만 반환했고 재정렬 모델이 각각 0.2, 0.8, 0.6점을 줬습니다. 높은 점수 순으로 두 편을 고르면 무엇이 남나요? 정작 필요한 D가 처음부터 빠졌다면 어느 단계를 먼저 점검할까요?",
    "answer": "B와 C가 남습니다. D는 모델이 평가할 후보에 없으므로 초기 검색어와 후보 수, 필터를 먼저 살핍니다. 재정렬 방식만 바꿔서는 목록에 없던 D를 복구할 수 없습니다."
  }
}
---

‘휴일에도 반납할 수 있는 지점’을 검색했습니다. ‘휴일 휴관 안내’와 ‘휴관일 무인 반납함’은 모두 관련 단어를 담고 있지만 원하는 조건에 맞는 정도는 다릅니다.

문서와 질문을 따로 벡터로 바꾸면 문서 벡터를 미리 만들어 둘 수 있습니다. 교차 인코더는 질문과 문서를 함께 읽습니다. ‘휴일’과 ‘반납할 수 있는’이라는 조건이 한 문서 안에서 어떻게 연결되는지도 점수에 반영할 수 있습니다.

글 만 편에 대해 매번 질문과 문서 쌍을 만 번 평가하면 시간이 듭니다. 먼저 검색으로 스무 편을 고르고, 스무 쌍만 평가한 뒤 상위 세 편을 답변의 근거로 넘기는 방식을 생각해 볼 수 있습니다.

RAGFlow 설정 안내에는 임베딩 모델, 재정렬 모델, 언어 모델을 각각 등록하는 단계가 있습니다. 답에 무인 반납함이 빠지면 처음 스무 편에 그 글이 있었는지, 다시 고른 세 편에 남았는지, 답변에 반영됐는지를 나눠 확인합니다.
