---
{
  "id": "postgres-reindex",
  "name": "인덱스를 다시 만드는 REINDEX",
  "aliases": [
    "REINDEX"
  ],
  "tags": [
    "PostgreSQL",
    "인덱스 관리"
  ],
  "domains": [
    "database"
  ],
  "definition": "REINDEX는 저장된 테이블 데이터를 읽어 기존 인덱스의 정의에 맞게 인덱스 내용을 다시 만드는 PostgreSQL 명령입니다.",
  "summary": "데이터량에 비해 인덱스가 크게 부풀었을 때 재구축을 검토합니다. 원본 테이블 공간의 문제인지 인덱스 공간의 문제인지부터 구분합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-index"
    },
    {
      "type": "compare",
      "id": "postgres-vacuum-full"
    },
    {
      "type": "related",
      "id": "locking"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/sql-reindex.html",
      "title": "PostgreSQL 18 · REINDEX",
      "scope": "인덱스 재구축이 필요한 상황과 기본 및 동시 재구축의 잠금 차이",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "고객 이름의 끝부분으로 검색할 때 기존 인덱스를 쓰지 못합니다. 같은 정의로 다시 만들면 검색 방식이 달라질까요?",
    "answer": "REINDEX는 인덱스의 논리적 정의를 유지합니다. 조건에 맞는 연산과 인덱스 종류를 먼저 검토해야 하며 재구축만으로 지원 범위가 늘지는 않습니다."
  }
}
---

연락처 서비스의 회원 수는 비슷한데 이메일 인덱스가 크게 늘었습니다. 주소 변경이 반복되고 인덱스 페이지 곳곳에 빈자리가 남았을 가능성이 있습니다.

먼저 테이블 본체와 각 인덱스가 각각 차지하는 크기를 확인합니다. 특정 인덱스가 비효율적으로 커졌다면 현재 행을 기준으로 그 인덱스를 다시 만들 수 있습니다. 이 과정에서 검색 키의 정의는 유지됩니다.

기본 REINDEX는 대상 테이블에 대한 쓰기를 차단합니다. 인덱스에 걸리는 강한 잠금 때문에 조회도 기다릴 수 있어 작업 중 영향이 큽니다.

운영 중에는 동시 재구축 옵션도 비교합니다. 쓰기를 계속 허용할 수 있는 대신 여러 번 읽고 기존 거래가 끝나기를 기다리는 등 추가 비용이 듭니다.
