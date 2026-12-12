---
{
  "id": "sqlite-fts5",
  "name": "SQLite FTS5 본문 검색",
  "aliases": [
    "SQLite Full-Text Search 5",
    "FTS5"
  ],
  "tags": [
    "SQLite",
    "전문 검색"
  ],
  "domains": [
    "database"
  ],
  "definition": "FTS5는 SQLite에서 문서의 텍스트를 검색 단위로 나누어 색인하고 단어나 구문에 일치하는 행을 찾게 하는 전문 검색 모듈입니다.",
  "summary": "많은 메모에서 한 단어를 찾을 때는 어떤 문자열을 한 검색 단위로 취급하는지 확인해야 합니다. 단어 일치와 부분 문자열 포함은 결과가 다를 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "inverted-index"
    },
    {
      "type": "related",
      "id": "lexical-search"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://sqlite.org/fts5.html",
      "title": "SQLite · fts5",
      "scope": "FTS5 가상 테이블 구성과 MATCH의 토큰 및 접두어 질의",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "문서에 network만 있는데 work라는 단어로 검색해 나오지 않았습니다. 인덱스가 손상됐다고 볼 수 있나요?",
    "answer": "기본 토큰 규칙에서 network 전체가 한 검색 단위일 수 있습니다. 단어 내부까지 찾아야 한다면 부분 문자열 검색을 지원하는 별도 방법을 검토합니다."
  }
}
---

영어 학습 노트 두 개에 각각 data model과 database design이 적혀 있습니다. FTS5를 지원하는 SQLite에서 CREATE VIRTUAL TABLE notes USING fts5(body)로 본문 검색용 표를 만들고 두 문장을 넣습니다.

기본 토큰 규칙에서 notes MATCH 'data'를 조건으로 쓰면 첫 문장은 찾지만 database라는 단어는 data와 다른 검색 단위라 두 번째 문장은 빠집니다.

data로 시작하는 단어까지 원하면 MATCH 'data*'와 같은 접두어 질의를 검토합니다. 이 조건은 단어 한가운데에 data가 있는 metadata까지 모두 찾는 규칙과는 다릅니다.

한국어 메모라면 사용하려는 토큰 규칙으로 띄어쓰기와 조사가 다른 예문을 직접 시험합니다. 영문에서 잘 된 단어 검색이 모든 언어의 어형 변화를 자동으로 처리한다고 가정하기 어렵습니다.
