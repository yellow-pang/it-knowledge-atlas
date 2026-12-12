---
{
  "id": "vector-search-filter",
  "name": "벡터 검색의 필터 적용 시점",
  "aliases": [
    "Metadata Filtering",
    "벡터 검색 필터",
    "메타데이터 필터"
  ],
  "tags": [
    "사전 필터",
    "사후 필터",
    "kNN",
    "Elasticsearch"
  ],
  "domains": [
    "ai"
  ],
  "definition": "벡터 검색의 조건 필터는 거리나 유사도와 별개로 문서의 분야, 언어, 발행일 같은 속성을 검사해 결과에 넣을 문서를 제한하는 규칙입니다.",
  "summary": "‘올해 글 중 가장 가까운 세 편’을 찾는 일과 ‘가까운 세 편에서 올해 글만 남기는 일’은 결과가 다를 수 있습니다. 후보를 찾는 과정에 조건을 넣을지, 추린 뒤에 적용할지 구별합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "semantic-search"
    },
    {
      "type": "related",
      "id": "hnsw"
    },
    {
      "type": "related",
      "id": "sql-order-limit"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Elasticsearch · Knn query",
      "url": "https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-knn-query",
      "checked": "2026-12-12",
      "scope": "Pre-filters and post-filters in knn query 절의 적용 시점과 결과 개수 차이"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "가까운 순서대로 A는 작년, B는 올해, C는 작년, D와 E는 올해 글입니다. 거리 순서가 정확할 때 세 편을 고른 뒤 올해 글만 남기면 무엇이 남나요? 올해 글 중 가까운 세 편을 찾으면 어떤가요?",
    "answer": "전체 상위 세 편 A, B, C에서 올해 글만 남기면 B뿐입니다. 처음부터 올해 글로 범위를 제한하면 B, D, E가 남습니다. 세 편을 채워야 한다면 후보 선택 시점에 조건을 반영합니다."
  }
}
---

질문과 가까운 문서 중 한국어로 된 두 편을 보여 주려 합니다. 각 문서에는 본문 외에 작성 언어가 기록돼 있습니다. 이런 부가 정보를 메타데이터라고 합니다.

거리순으로 1위는 영어, 2위는 한국어, 3위도 한국어라고 합시다. 먼저 두 편을 뽑고 영어 글을 빼면 2위 글 한 편만 남습니다. 결과를 고른 뒤 걸러 내는 사후 필터입니다.

반대로 후보를 찾을 때부터 언어가 한국어인 글을 대상으로 삼으면 2위와 3위를 함께 고를 수 있습니다. Elasticsearch에서 knn 질의 안의 filter는 이처럼 근사 검색 과정에 조건을 적용하는 사전 필터입니다.

실제 근사 검색에서는 가장 가까운 두 편을 놓치는 일도 있습니다. 결과 수가 기대보다 적을 때는 조건에 맞는 원본 수와 필터 적용 순서를 먼저 확인하고, 찾은 글의 순위가 어긋날 때는 탐색 범위도 살펴봅니다.
