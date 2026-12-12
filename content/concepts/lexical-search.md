---
{
  "id": "lexical-search",
  "name": "어휘 검색",
  "aliases": [
    "Lexical Search",
    "어휘검색",
    "키워드 검색",
    "전문 검색",
    "Full-Text Search"
  ],
  "tags": [
    "검색어",
    "일치 조건",
    "문서 분석"
  ],
  "domains": [
    "ai"
  ],
  "definition": "어휘 검색은 검색어와 문서에서 뽑은 낱말이나 표현이 서로 일치하는지 살펴 관련 문서를 찾는 방법입니다.",
  "summary": "‘요청 재전송’을 찾을 때 두 낱말이 모두 있어야 하는지 하나만 있어도 되는지에 따라 결과가 달라집니다. 같은 뜻도 서로 다른 표현으로 쓰면 검색에서 빠질 수 있습니다.",
  "relations": [
    {
      "type": "related",
      "id": "http-idempotency"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Elasticsearch · Full-text search",
      "url": "https://www.elastic.co/docs/solutions/search/full-text",
      "checked": "2026-12-12",
      "scope": "어휘 검색에서 문서와 검색어를 분석하는 이유와 의미 검색과의 결합"
    },
    {
      "title": "Elasticsearch · Whitespace tokenizer",
      "url": "https://www.elastic.co/docs/reference/text-analysis/analysis-whitespace-tokenizer",
      "checked": "2026-12-12",
      "scope": "공백 문자를 만나면 낱말을 분리하는 규칙"
    },
    {
      "title": "Elasticsearch · Match query",
      "url": "https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-match-query",
      "checked": "2026-12-12",
      "scope": "text 필드에서 검색어를 분석하고 operator로 OR와 AND를 선택하는 방식"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 회상 과제를 작성하고 원자료와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "제목이 ‘요청 재전송’, ‘요청 기록’, ‘응답 확인’인 글만 있습니다. 제목과 검색어를 공백으로만 나누고 낱말이 정확히 일치해야 합니다. ‘요청 재전송’을 검색하면 두 낱말을 모두 요구할 때와 하나만 있어도 될 때 각각 어떤 글이 나오나요?",
    "answer": "두 낱말을 모두 요구하면 ‘요청 재전송’만 나옵니다. 하나 이상이면 ‘요청’이 있는 ‘요청 기록’도 나옵니다. ‘응답 확인’에는 두 낱말이 모두 없습니다."
  }
}
---

세 글의 제목만 검색하는 작은 목록을 만들어 봅시다. 제목은 ‘요청 재전송’, ‘요청 기록’, ‘응답 확인’입니다. 제목과 검색어는 공백에서만 나눕니다. 나눈 뒤에는 낱말 전체가 같아야 일치로 셉니다.

‘요청 재전송’을 검색하면 ‘요청’은 첫째와 둘째 제목에 있고, ‘재전송’은 첫째에만 있습니다. 둘 다 있어야 한다는 조건(AND)이면 첫째만 남습니다. 하나 이상 있으면 된다는 조건(OR)이면 첫째와 둘째가 모두 남습니다.

같은 뜻으로 ‘다시 보내도 될까’를 입력해 봅시다. ‘다시’, ‘보내도’, ‘될까’는 세 제목 어디에도 없습니다. OR로 넓혀도 결과가 없습니다. 이때는 ‘재전송’으로 바꿔 검색하면 첫째 글이 나옵니다.

검색 결과는 낱말을 정하는 규칙에도 달려 있습니다. 예를 들어 이 규칙에서는 ‘요청’과 ‘요청을’도 서로 다릅니다. Elasticsearch에서는 공백으로 나누는 방식이 여러 선택지 중 하나이며, 검색할 때 낱말을 조합하는 조건도 정할 수 있습니다.
