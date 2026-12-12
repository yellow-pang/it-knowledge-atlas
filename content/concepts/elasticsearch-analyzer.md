---
{
  "id": "elasticsearch-analyzer",
  "name": "Elasticsearch 텍스트 분석기",
  "aliases": [
    "Text Analyzer",
    "애널라이저",
    "텍스트 분석기"
  ],
  "tags": [
    "토큰 필터",
    "공백 분리",
    "소문자 변환"
  ],
  "domains": [
    "ai"
  ],
  "definition": "Elasticsearch 텍스트 분석기는 문장을 색인하거나 검색할 때 원문을 어떤 낱말 단위로 나누고 바꿀지 정하는 처리 과정입니다.",
  "summary": "공백에서만 자르면 마침표도 앞 단어에 붙어 남습니다. 영문을 소문자로 바꾸더라도 문장부호가 자동으로 없어지지는 않습니다. 검색이 어긋나면 양쪽에서 실제로 만들어진 낱말을 비교합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "lexical-search"
    },
    {
      "type": "compare",
      "id": "tokenization"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Elastic · Anatomy of an analyzer",
      "url": "https://www.elastic.co/docs/manage-data/data-store/text-analysis/anatomy-of-an-analyzer",
      "checked": "2026-12-12",
      "scope": "문자 처리와 토크나이저, 토큰 필터의 역할 및 소문자 변환"
    },
    {
      "title": "Elastic · Whitespace tokenizer",
      "url": "https://www.elastic.co/docs/reference/text-analysis/analysis-whitespace-tokenizer",
      "checked": "2026-12-12",
      "scope": "공백을 경계로 나누고 구두점은 토큰에 남기는 동작"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "‘DB Guide!’를 공백에서만 나눈 뒤 영문을 소문자로 바꿉니다. 검색어 ‘Guide’도 같은 규칙으로 처리합니다. 각각의 토큰은 무엇이며 토큰이 완전히 같아야 한다면 일치할까요?",
    "answer": "문서에는 ‘db’와 ‘guide!’가, 검색어에는 ‘guide’가 생깁니다. 문서 쪽 느낌표가 남아 있으므로 토큰 전체는 일치하지 않습니다."
  }
}
---

영문 설명서 제목 ‘Fast SQL.’을 등록합니다. 제목의 낱말을 검색 단위로 삼으려면 어디서 자르고 무엇을 바꿀지 정해야 합니다. 잘라 낸 단위를 토큰이라고 합니다.

Elasticsearch에서 문자 자체를 미리 고치는 단계는 생략하고 whitespace 토크나이저를 쓰면 공백을 기준으로 ‘Fast’와 ‘SQL.’이 생깁니다. 마침표는 공백이 아니어서 남습니다.

다음에 lowercase 토큰 필터를 거치면 ‘fast’와 ‘sql.’이 됩니다. 같은 방식으로 처리한 검색어 ‘FAST’는 ‘fast’가 됩니다. 완전히 같은 토큰을 찾는 조건이라면 첫 단어와 맞습니다.

검색어 ‘SQL’은 ‘sql’이라 ‘sql.’과 다릅니다. 마침표를 구분자로 처리할지 결정하려면 ‘1.2’처럼 점이 의미를 가지는 사례도 함께 시험해야 합니다. 분석기를 바꿀 때는 문서와 검색어 양쪽의 분석 결과를 살펴봅니다.
