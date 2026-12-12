---
{
  "id": "sql-intersect",
  "name": "INTERSECT와 공통 행",
  "aliases": [
    "INTERSECT",
    "INTERSECT ALL"
  ],
  "tags": [
    "교집합",
    "중복 횟수"
  ],
  "domains": [
    "database"
  ],
  "definition": "INTERSECT는 두 조회 결과에 공통으로 나타나는 행을 구하는 SQL 집합 연산입니다.",
  "summary": "양쪽에 같은 사람이 여러 번 등장할 때 이름 목록을 원하는지 양쪽에서 짝지을 수 있는 횟수를 원하는지 먼저 정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-union"
    },
    {
      "type": "related",
      "id": "sql-join"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/queries-union.html",
      "title": "PostgreSQL 18 · Combining Queries",
      "scope": "두 결과에 모두 있는 행과 ALL을 붙였을 때의 중복 유지",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "서점 두 곳에 A책이 네 권과 한 권, B책이 두 권씩 있습니다. 책 이름에 INTERSECT ALL을 적용하면 몇 행인가요?",
    "answer": "A는 한 번, B는 두 번으로 세 행입니다. 각 이름이 양쪽에서 등장한 횟수 중 작은 수만큼 남습니다. ALL을 빼면 두 행입니다."
  }
}
---

문화센터에서 봄과 가을 강좌를 모두 신청한 회원을 찾습니다. 봄 명단의 회원 번호는 1, 1, 2이고 가을에는 1, 1, 1, 3입니다. 한 회원이 서로 다른 강좌에 신청하면 같은 번호가 여러 번 나옵니다.

두 명단에서 회원 번호만 조회해 INTERSECT로 연결하면 결과는 1 한 행입니다. INTERSECT ALL을 사용하면 봄에 두 번, 가을에 세 번 나온 1을 두 번까지 짝지을 수 있습니다.

같은 두 명단을 회원 번호로 내부 조인하면 1번의 두 신청 각각에 세 신청이 연결돼 여섯 행이 생깁니다. 공통 원소의 개수와 조합 수는 다릅니다.

명단의 계절까지 결과 열에 넣으면 봄과 가을이 서로 달라 두 열이 모두 일치하는 행은 없습니다.
