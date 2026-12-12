---
{
  "id": "hash-join",
  "name": "해시 조인",
  "aliases": [
    "Hash Join",
    "해쉬 조인"
  ],
  "tags": [
    "빌드 입력",
    "탐색 입력",
    "해시 버킷"
  ],
  "domains": [
    "database"
  ],
  "definition": "해시 조인은 한쪽 입력을 조인 키에 따라 해시 표로 정리한 뒤 다른 쪽의 키로 후보를 찾아 같은 키를 가진 행을 연결하는 방식입니다.",
  "summary": "같은 칸에 들어간 행부터 비교하면 매번 목록 전체를 볼 필요가 줄어듭니다. 같은 키를 가진 행이 여러 개라면 조건을 만족하는 쌍을 모두 결과에 넣어야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-join"
    },
    {
      "type": "prerequisite",
      "id": "hash-function"
    },
    {
      "type": "related",
      "id": "hash-collision"
    },
    {
      "type": "compare",
      "id": "nested-loop-join"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 51.5 Planner/Optimizer",
      "url": "https://www.postgresql.org/docs/18/planner-optimizer.html",
      "checked": "2026-12-12",
      "scope": "해시 표를 먼저 만드는 입력과 키로 일치하는 행을 찾는 입력의 역할"
    },
    {
      "title": "PostgreSQL 18 · 14.1 Using EXPLAIN",
      "url": "https://www.postgresql.org/docs/18/using-explain.html",
      "checked": "2026-12-12",
      "scope": "Hash Join과 하위 Hash 노드의 입력 및 메모리 사용 표시"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 사례, 회상 문답을 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "해시 표를 만드는 쪽에 키 4가 세 행, 키 9가 한 행 있습니다. 두 키가 같은 칸에 들어갔습니다. 반대쪽에 키 4가 두 행뿐이라면 키가 같은 모든 쌍을 반환하는 내부 조인 결과는 몇 행이고 키 9가 빠지는 이유는 무엇인가요?",
    "answer": "키 4의 두 행이 각각 세 행과 만나 6행입니다. 해시 칸은 후보 범위입니다. 키 9는 같은 칸에 있어도 실제 값이 4와 다르므로 제외됩니다."
  }
}
---

회원 등급을 주문 내역에 붙입니다. 회원 번호가 12, 17, 23인 세 명을 먼저 해시 표에 넣습니다. 원리를 보기 위해 번호를 5로 나눈 나머지를 칸 번호로 씁니다.

12와 17은 모두 나머지가 2여서 같은 칸에 들어가고 23은 3번 칸으로 갑니다. 서로 다른 키도 같은 칸에 들어갈 수 있습니다.

이제 주문 표에서 회원 번호 17인 주문을 꺼냅니다. 같은 계산으로 2번 칸을 찾고 그 안에서 실제 번호가 17인 회원을 골라 등급을 붙입니다. 이 방식으로 주문을 한 건씩 처리합니다.

회원 번호가 거의 모두 같은 칸에 몰리면 칸을 찾아도 후보가 많습니다. 또 첫 입력을 해시 표로 만들 시간과 공간이 필요합니다. 주문 한 건의 회원만 조회할 때는 이미 있는 회원 인덱스를 이용해 곧바로 찾는 쪽이 유리할 수 있습니다.
