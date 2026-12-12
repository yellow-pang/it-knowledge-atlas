---
{
  "id": "elasticsearch-filter-context",
  "name": "Elasticsearch 검색 조건과 필터",
  "aliases": [
    "Filter Context",
    "Query Context",
    "bool filter"
  ],
  "tags": [
    "관련도 점수",
    "필수 조건",
    "문서 범위"
  ],
  "domains": [
    "ai"
  ],
  "definition": "Elasticsearch에서 필터 문맥은 각 문서가 조건을 만족하는지만 검사하고 그 조건의 일치 정도는 관련도 점수에 반영하지 않는 방식입니다.",
  "summary": "‘검색’과 관련된 공개 글을 찾는다면 공개 여부는 후보를 거르는 조건입니다. 후보 안의 순위를 정할 때는 제목이나 본문과 검색어가 얼마나 잘 맞는지를 따로 평가할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "inverted-index"
    },
    {
      "type": "related",
      "id": "bm25"
    },
    {
      "type": "related",
      "id": "vector-search-filter"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Elastic · Query and filter context",
      "url": "https://www.elastic.co/docs/reference/query-languages/query-dsl/query-filter-context",
      "checked": "2026-12-12",
      "scope": "조건 충족 여부와 관련도 점수 계산의 역할 차이"
    },
    {
      "title": "Elastic · Boolean query",
      "url": "https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-bool-query",
      "checked": "2026-12-12",
      "scope": "bool의 must와 filter가 결과 포함 여부와 점수에 미치는 영향"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "제목 일치 점수가 A는 8, B는 5, C는 3입니다. A는 초안이고 B와 C는 발행됐습니다. 세 글 모두 제목 조건을 만족합니다. 제목은 must로 평가하고 발행 여부만 filter로 검사할 때 점수 내림차순으로 보면 어떤 순서인가요? 발행된 두 글에 추가 점수가 있나요?",
    "answer": "B, C 순입니다. A는 점수가 높아도 발행 조건에서 빠집니다. 발행 여부는 필터에서 검사하므로 B와 C에 그 조건으로 인한 추가 점수는 없습니다."
  }
}
---

기술 자료실에서 ‘캐시’라는 단어와 관련된 올해 글을 찾습니다. 제목이 검색어와 얼마나 잘 맞는지 평가하되 작년 글은 아무리 잘 맞아도 제외하려고 합니다.

Elasticsearch의 bool 쿼리에서 제목과 검색어를 비교하는 조건을 must에 넣습니다. 이렇게 하면 제목 조건이 필수이고 그 조건이 관련도 점수에도 기여할 수 있습니다.

발행 연도가 올해라는 조건은 filter에 둡니다. 제목 점수가 9점인 작년 글과 6점인 올해 글이 있으면 작년 글은 결과에서 빠집니다. 올해 글은 연도 조건을 만족했다고 해서 점수를 더 받지는 않습니다.

발행 여부나 연도만 거르고 싶을 때는 필터만 둘 수 있습니다. 이때 별도의 점수 계산이 없다면 원하는 표시 순서를 따로 정해야 합니다. 최근 자료가 먼저라면 발행일과 동점을 가르는 고유 번호가 필요합니다.
