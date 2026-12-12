---
{
  "id": "mean-reciprocal-rank",
  "name": "평균 역순위",
  "aliases": [
    "MRR",
    "Mean Reciprocal Rank",
    "평균 역수 순위"
  ],
  "tags": [
    "첫 관련 문서",
    "검색 평가"
  ],
  "domains": [
    "ai"
  ],
  "definition": "평균 역순위는 각 질문에서 처음으로 관련 문서가 나타난 순위의 역수를 구한 뒤 전체 질문에 걸쳐 평균을 낸 지표입니다.",
  "summary": "정답을 담은 글 한 편을 빨리 여는 것이 목표라면 첫 관련 글이 어디에 나오는지가 중요합니다. 첫 글 뒤에 관련 문서가 더 늘어도 첫 순위가 같으면 이 지표는 그대로입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "search-evaluation"
    },
    {
      "type": "compare",
      "id": "reciprocal-rank-fusion"
    },
    {
      "type": "related",
      "id": "cross-encoder-reranking"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Elasticsearch · Ranking evaluation",
      "url": "https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-rank-eval",
      "checked": "2026-12-12",
      "scope": "Mean reciprocal rank 절의 첫 관련 문서 순위와 질의별 역수의 평균"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "세 질문에서 상위 5건 중 첫 관련 문서의 순위가 각각 1위, 2위, 없음입니다. 없는 경우 0점이면 평균 역순위는 얼마인가요? 두 번째 질문에서 3위도 관련 글로 바뀌면 어떻게 되나요?",
    "answer": "(1+1/2+0)÷3으로 0.5입니다. 두 번째 질문의 첫 관련 문서는 여전히 2위이므로 3위의 관련성이 바뀌어도 평균 역순위는 같습니다."
  }
}
---

자료실에서 검색한 뒤 관련 글을 한 편만 열고 돌아가는 경우를 생각해 봅시다. 첫 결과가 곧바로 답인 경우와 네 번째까지 내려가야 답이 나오는 경우를 구별하고 싶습니다.

평가 전에 어떤 문서가 질문과 관련 있는지 표시하고 상위 몇 편까지 볼지 정합니다. 처음 관련 글이 1위에 있으면 1점, 2위면 1/2점, 4위면 1/4점을 줍니다. 정한 범위에 없으면 이 예에서는 0점으로 셉니다.

네 질문의 첫 관련 글이 차례로 1위, 1위, 2위, 4위라면 합계는 2.75점입니다. 질문 네 개로 나누면 평균 역순위는 0.6875입니다. 2위에서 1위로 올릴 때의 점수 차이가 4위에서 3위로 올릴 때보다 큽니다.

첫 글만 정답이고 나머지가 전부 무관해도 네 질문 모두 1위에서 답을 찾았다면 평균 역순위는 1입니다. 여러 근거를 빠짐없이 모아야 하는 과제라면 관련 글 전체 중 얼마나 찾았는지 재현율도 계산하세요.
