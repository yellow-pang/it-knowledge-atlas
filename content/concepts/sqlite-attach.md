---
{
  "id": "sqlite-attach",
  "name": "SQLite 파일을 연결하는 ATTACH",
  "aliases": [
    "ATTACH DATABASE"
  ],
  "tags": [
    "SQLite",
    "데이터 결합"
  ],
  "domains": [
    "database"
  ],
  "definition": "ATTACH DATABASE는 열려 있는 SQLite 연결에 다른 데이터베이스를 이름과 함께 추가해 한 SQL 문에서 여러 저장소를 참조하게 하는 명령입니다.",
  "summary": "원본 사전과 개인 단어장을 서로 다른 파일로 보관해도 공통 단어 번호가 있으면 한 연결에서 조회할 수 있습니다. 같은 이름의 표가 있으면 소속을 표시합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-join"
    },
    {
      "type": "related",
      "id": "sqlite-without-rowid"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://sqlite.org/lang_attach.html",
      "title": "SQLite · lang_attach",
      "scope": "ATTACH DATABASE의 연결 범위와 스키마 이름을 포함한 테이블 참조",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "점검용 연결에서는 archive.logs가 보이는데 서비스의 새 연결에서는 표를 찾지 못합니다. 먼저 어디를 확인할까요?",
    "answer": "서비스 연결에서 보관 파일을 archive라는 이름으로 붙였는지 확인합니다. 다른 연결에서 실행한 ATTACH의 효력은 그 연결에 한정됩니다."
  }
}
---

개인 학습 파일의 review 표에는 복습할 단어 번호만 있습니다. 공통 사전 파일의 words 표에는 단어 번호와 뜻이 있습니다. 매번 전체 사전을 개인 파일로 복사하지 않고 뜻을 붙여 읽으려 합니다.

개인 파일을 연 연결에서 ATTACH DATABASE 'dict.db' AS lex로 공통 파일을 붙입니다. 이제 main.review와 lex.words처럼 소속을 표시하고 두 표를 단어 번호로 연결할 수 있습니다.

두 파일에 모두 words라는 표가 있다면 이름을 생략할 때 의도하지 않은 쪽을 읽을 수 있습니다. 파일마다 붙인 이름을 명시하면 어떤 사전 판을 대상으로 했는지 조회문에서도 확인하기 쉽습니다.

연결을 끝내고 새로 열면 이전에 붙였던 이름이 자동으로 유지되지 않습니다. 연결을 여러 개 쓰는 앱이라면 조회를 실행하는 연결마다 필요한 파일이 준비됐는지 봅니다.
