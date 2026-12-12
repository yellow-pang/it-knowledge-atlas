---
{
  "id": "search-evaluation",
  "name": "검색 결과 평가",
  "aliases": [
    "Search Evaluation",
    "Information Retrieval Evaluation",
    "검색결과평가",
    "Precision@K",
    "Recall@K"
  ],
  "tags": [
    "정밀도",
    "재현율",
    "순위"
  ],
  "domains": [
    "ai"
  ],
  "definition": "검색 결과 평가는 미리 관련성을 판단해 둔 문서와 검색 결과를 비교해 필요한 자료를 얼마나 잘 찾았는지 확인하는 과정입니다.",
  "summary": "처음 세 편만 읽을 때는 그중 몇 편이 쓸모 있는지 궁금합니다. 필요한 자료를 빠짐없이 찾으려면 관련 글 전체에서 몇 편을 찾아냈는지도 봐야 합니다. 두 비율은 분모가 다릅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "lexical-search"
    },
    {
      "type": "related",
      "id": "semantic-search"
    },
    {
      "type": "related",
      "id": "set"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Elasticsearch · Ranking evaluation API",
      "url": "https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-rank-eval",
      "checked": "2026-12-12",
      "scope": "Precision at K와 Recall at K의 분모, 상위 K건 안에서의 순서에 무관한 점과 첫 관련 결과 순위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "전체 글 중 질문과 관련된 글은 네 편입니다. 검색 상위 세 편은 관련, 무관, 관련 순입니다. 상위 세 편 기준 정밀도와 재현율은 각각 얼마인가요? 첫째와 둘째 순위만 바꾸면 두 값이 달라질까요?",
    "answer": "상위 세 편 중 두 편이 관련되므로 정밀도는 2/3, 관련된 네 편 중 두 편을 찾았으므로 재현율은 2/4입니다. 두 글의 순위만 바꾸면 첫 관련 글은 늦게 나오지만 두 비율은 그대로입니다."
  },
  "comparisonTable": {
    "caption": "관련 글이 A, B, C, D이고 상위 세 편은 A, X, B일 때",
    "columns": [
      "지표",
      "나누는 기준",
      "결과"
    ],
    "rows": [
      [
        "정밀도",
        "살펴본 세 편",
        "2/3 ≈ 67%"
      ],
      [
        "재현율",
        "관련 글 네 편",
        "2/4 = 50%"
      ]
    ]
  }
}
---

‘다시 보내도 될까’라는 질문의 의도가 복습 평가의 중복 저장 여부를 알아보는 것이라고 정합니다. 작은 문서 모음 전체를 읽고 이 질문에 도움이 되는 글을 미리 표시했더니 A, B, C, D 네 편이었습니다.

검색 결과의 상위 몇 건을 평가할지 정한 수를 K라고 합니다. K를 3으로 정했을 때 서로 다른 글 A, X, B가 차례로 나왔습니다. X는 관련 없는 글입니다.

정밀도(Precision@3)는 상위 세 편 중 몇 편이 관련 있는지를 봅니다. A와 B가 해당하므로 2/3, 약 67%입니다. 재현율(Recall@3)은 관련 글 네 편 중 몇 편을 찾았는지를 봅니다. 같은 두 편을 찾았지만 전체 관련 글로 나누므로 2/4, 즉 50%입니다.

순서가 X, A, B로 바뀌면 첫 관련 글을 읽기 위해 한 편 더 지나쳐야 합니다. 하지만 상위 세 편에 든 글이 그대로라서 두 비율은 바뀌지 않습니다. 첫 화면에서 곧바로 답을 찾는 경험이 중요하다면 첫 관련 글이 몇 번째에 나왔는지도 기록하세요.
