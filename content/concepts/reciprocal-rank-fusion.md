---
{
  "id": "reciprocal-rank-fusion",
  "name": "역순위 융합",
  "aliases": [
    "RRF",
    "Reciprocal Rank Fusion",
    "순위 역수 융합",
    "하이브리드 검색"
  ],
  "tags": [
    "순위 결합",
    "어휘 검색",
    "의미 검색"
  ],
  "domains": [
    "ai"
  ],
  "definition": "역순위 융합은 여러 검색 결과에서 각 문서가 차지한 순위에 일정한 수를 더한 뒤 그 역수를 합산해 최종 순서를 정하는 방법입니다.",
  "summary": "어휘 검색 점수와 벡터 유사도는 숫자의 범위와 의미가 다릅니다. 목록 안에서의 등수를 이용하면 두 점수를 같은 척도로 환산하지 않고도 여러 목록에서 두루 높은 글을 찾을 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "lexical-search"
    },
    {
      "type": "prerequisite",
      "id": "semantic-search"
    },
    {
      "type": "related",
      "id": "bm25"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Elasticsearch · Reciprocal rank fusion",
      "url": "https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion",
      "checked": "2026-12-12",
      "scope": "RRF의 순위별 기여도 식과 rank_constant, rank_window_size가 결과에 미치는 영향"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "두 검색기가 각각 A·B와 C·B 순으로 두 편씩 반환했습니다. 각 목록에서 얻는 점수를 1÷(1+순위)로 정하고 목록에 없으면 0점으로 셉니다. 세 글의 합산 점수와 최종 1위는 무엇인가요?",
    "answer": "A와 C는 각각 한 목록에서만 1위라 1/2점입니다. B는 두 목록에서 모두 2위라 1/3을 두 번 더해 2/3점입니다. 합산하면 B가 1위입니다."
  },
  "comparisonTable": {
    "caption": "목록마다 두 편을 가져오고 상수를 2로 설정한 경우",
    "columns": [
      "문서",
      "어휘·의미 순위",
      "합계"
    ],
    "rows": [
      [
        "요청 형식",
        "1위·없음",
        "1/3"
      ],
      [
        "재시도 규칙",
        "2위·2위",
        "1/2"
      ],
      [
        "응답 지연",
        "없음·1위",
        "1/3"
      ]
    ]
  }
}
---

‘요청을 다시 보내면 어떻게 되나’라고 물었습니다. 어휘 검색에서는 ‘요청 형식’이 앞서고 의미 검색에서는 ‘응답 지연’이 앞섰습니다. ‘재시도 규칙’은 두 목록 모두 2위였습니다.

검색 방식마다 점수가 달라 그대로 더하면 숫자 범위가 큰 쪽의 영향이 커질 수 있습니다. 역순위 융합에서는 대신 1위부터 세는 순위를 씁니다. 계산을 단순하게 하려고 순위에 더할 상수를 2로 정합니다.

각 목록에서 1위는 1÷(2+1)로 1/3점, 2위는 1÷(2+2)로 1/4점입니다. 상위 두 편씩만 합치면 ‘재시도 규칙’은 두 번 등장해 총 1/2점을 얻습니다. 한 번씩만 등장한 두 글보다 높습니다.

각 목록에서 1위만 가져왔다면 ‘재시도 규칙’은 후보에도 들지 못합니다. 여러 검색을 함께 쓰는 하이브리드 검색에서는 결합 방식과 함께 각 목록에서 어디까지 가져왔는지도 기록합니다.
