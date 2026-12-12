---
{
  "id": "inverted-index",
  "name": "역색인과 문서 번호 목록",
  "aliases": [
    "Inverted Index",
    "역인덱스",
    "포스팅 목록"
  ],
  "tags": [
    "용어 사전",
    "문서 번호",
    "교집합"
  ],
  "domains": [
    "ai"
  ],
  "definition": "역색인은 낱말을 출발점으로 삼아 그 낱말이 들어 있는 문서를 찾도록 정리한 구조입니다.",
  "summary": "본문을 한 편씩 다시 읽지 않고 검색어마다 문서 번호 목록을 찾습니다. 두 낱말이 모두 필요한 경우에는 두 목록에 공통으로 나타난 번호만 남길 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "elasticsearch-analyzer"
    },
    {
      "type": "prerequisite",
      "id": "set"
    },
    {
      "type": "related",
      "id": "database-index"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Elastic · doc_values",
      "url": "https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/doc-values",
      "checked": "2026-12-12",
      "scope": "용어에서 문서 목록을 찾는 역색인과 문서별 필드 값을 읽는 구조의 방향 차이"
    },
    {
      "title": "Elastic · Boolean query",
      "url": "https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-bool-query",
      "checked": "2026-12-12",
      "scope": "여러 필수 조건을 모두 만족해야 하는 논리 조합"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "‘검색’의 문서 번호 목록은 1, 3, 5이고 ‘서버’의 목록은 2, 3, 5입니다. 두 낱말을 모두 포함하는 문서와 하나 이상 포함하는 문서는 각각 무엇인가요? 번호 목록만 보고 ‘검색 서버’가 이 순서로 붙어 있는지도 판단할 수 있나요?",
    "answer": "두 낱말을 모두 포함하는 문서는 3과 5입니다. 하나 이상 포함하는 문서는 1, 2, 3, 5입니다. 번호만으로는 낱말의 위치나 순서를 알 수 없습니다."
  },
  "comparisonTable": {
    "caption": "같은 자료에서 질문에 따른 탐색 방향",
    "columns": [
      "궁금한 점",
      "먼저 찾을 것"
    ],
    "rows": [
      [
        "취소가 들어간 글은?",
        "‘취소’에 연결된 번호 2와 3"
      ],
      [
        "2번 글에 무슨 말이 있나?",
        "2번 글의 ‘신청’과 ‘취소’"
      ]
    ]
  }
}
---

1번 글은 ‘대출 신청’, 2번 글은 ‘신청 취소’, 3번 글은 ‘대출 신청 취소’입니다. 공백에서 낱말을 나눠 문서마다 나온 낱말을 기록합니다.

이제 기록의 방향을 바꿉니다. ‘대출’의 목록은 1과 3, ‘신청’은 1과 2와 3, ‘취소’는 2와 3입니다. 낱말에서 출발해 해당 문서를 찾는 이 목록을 포스팅 목록이라고 부릅니다.

‘대출’과 ‘취소’를 둘 다 찾으려면 1과 3이 든 목록을 2와 3이 든 목록과 대조합니다. 공통 번호는 3뿐입니다. 세 글을 모두 다시 분석하지 않고 후보를 알아냈습니다.

3번 글에서는 두 낱말 사이에 ‘신청’이 끼어 있습니다. ‘대출 취소’가 정확히 붙어 있는 문장을 찾으려면 문서 번호 외에 낱말 위치를 확인할 정보가 더 필요합니다.
