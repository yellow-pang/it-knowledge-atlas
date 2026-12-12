---
{
  "id": "semantic-search",
  "name": "의미 검색",
  "aliases": [
    "Semantic Search",
    "의미검색",
    "시맨틱 검색",
    "의미 기반 검색"
  ],
  "tags": [
    "하이브리드 검색",
    "벡터 검색",
    "질의 임베딩",
    "유사도"
  ],
  "domains": [
    "ai"
  ],
  "definition": "의미 검색은 표현이 달라도 질문의 뜻과 관련 있는 내용을 찾도록 문서를 비교하는 검색 방법입니다.",
  "summary": "‘다시 보내도 될까’와 ‘요청 재전송과 중복 방지’가 공통 낱말 없이도 연결될 수 있습니다. 다만 무엇을 보내려는지 빠진 질문은 우편이나 메시지에 관한 글과도 가까울 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "embedding"
    },
    {
      "type": "prerequisite",
      "id": "lexical-search"
    },
    {
      "type": "compare",
      "id": "lexical-search"
    },
    {
      "type": "related",
      "id": "cosine-similarity"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Elasticsearch · Hybrid search",
      "url": "https://www.elastic.co/docs/solutions/search/hybrid-search",
      "checked": "2026-12-12",
      "scope": "키워드 일치와 벡터 유사도 검색 결과를 하나의 순위로 합치는 방식"
    },
    {
      "title": "Elasticsearch · Semantic search",
      "url": "https://www.elastic.co/docs/solutions/search/semantic-search",
      "checked": "2026-12-12",
      "scope": "텍스트의 뜻을 바탕으로 검색하는 모델과 벡터 검색의 관계"
    },
    {
      "title": "Sentence Transformers · Semantic Search",
      "url": "https://sbert.net/examples/sentence_transformer/applications/semantic-search/README.html",
      "checked": "2026-12-12",
      "scope": "Symmetric vs. Asymmetric Semantic Search의 짧은 질문과 긴 문단, encode_query와 encode_document의 역할"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "공백으로 나눈 낱말이 하나라도 일치해야 하는 검색에서는 ‘다시 보내도 될까’로 ‘요청 재전송과 중복 방지’를 찾지 못합니다. 임베딩을 쓰면 어떻게 후보에 넣을 수 있나요? 우편 관련 글도 나온다면 질문을 어떻게 보완할까요?",
    "answer": "질문과 문서의 임베딩을 같은 공간에서 비교해 유사도가 높으면 공통 낱말이 없어도 후보에 넣습니다. ‘복습 저장 응답이 끊겼는데 같은 요청을 다시 보내도 될까’처럼 대상과 상황을 보탭니다."
  },
  "comparisonTable": {
    "caption": "공통 낱말이 없는 표현을 찾을 때",
    "columns": [
      "기준",
      "공백으로 나눈 어휘 검색",
      "임베딩을 쓴 의미 검색"
    ],
    "rows": [
      [
        "비교 대상",
        "낱말",
        "질문과 문서의 벡터"
      ],
      [
        "후보가 되는 조건",
        "낱말 일치",
        "유사도 상위권"
      ],
      [
        "놓치기 쉬운 단서",
        "다른 표현으로 쓴 말",
        "짧은 질문에 생략된 상황"
      ]
    ]
  }
}
---

‘다시 보내도 될까’라는 질문으로 ‘요청 재전송과 중복 방지’라는 글을 찾고 싶습니다. 두 문구를 공백으로 나누면 같은 낱말이 하나도 없습니다. 이번에는 질문과 글을 각각 숫자 묶음인 임베딩으로 바꾸어 비교합니다.

먼저 문서마다 임베딩을 만들어 둡니다. 사용자가 질문하면 질문도 문서와 비교할 수 있는 같은 좌표 공간의 벡터로 바꿉니다. 질문과 각 문서가 얼마나 가까운지 유사도를 구해 점수가 높은 순서대로 후보를 보여 줍니다.

짧은 질문과 긴 답변의 관계를 학습한 모델이라면 ‘다시 보내다’와 ‘재전송’을 연결할 수 있습니다. 오픈소스 Sentence Transformers에서는 이 용도에 맞춰 질문과 문서를 각각 처리하는 기능을 제공합니다.

하지만 질문만 보면 우편물을 다시 보내려는 상황일 수도 있습니다. ‘복습 저장 응답이 끊겼는데 같은 요청을 다시 보내도 될까’처럼 질문에 단서를 더해 봅시다. 실제로 멱등성 글이 앞에 오는지는 사용할 모델과 문서 모음에서 확인해야 합니다.

검색어에 ‘HTTP 409’처럼 정확히 일치해야 유용한 단서도 있다면 어떨까요? 어휘 검색으로 해당 코드를 담은 글을 찾고, 의미 검색으로는 ‘저장하려는 버전이 오래됐다’처럼 상황을 풀어 쓴 글을 찾을 수 있습니다. 두 결과를 모아 하나의 순위로 보여 주는 방식이 하이브리드 검색입니다.
