---
{
  "id": "sql-recursive-cte",
  "name": "재귀 CTE와 계층 탐색",
  "aliases": [
    "WITH RECURSIVE",
    "Recursive CTE"
  ],
  "tags": [
    "작업 테이블",
    "부모 자식"
  ],
  "domains": [
    "database"
  ],
  "definition": "재귀 CTE는 처음 얻은 행을 출발점으로 삼아 직전 단계의 결과에서 다음 행들을 반복해 찾는 SQL 구문입니다.",
  "summary": "폴더가 몇 단계인지 미리 몰라도 하위 폴더를 차례로 찾을 수 있습니다. 시작점, 다음 단계로 가는 조건, 반복이 끝나는 조건을 나눠 생각합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-cte"
    },
    {
      "type": "related",
      "id": "sql-self-join"
    },
    {
      "type": "related",
      "id": "tree"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/queries-with.html",
      "title": "PostgreSQL 18 · WITH Queries",
      "scope": "비재귀 항과 재귀 항의 반복 및 작업 테이블 종료와 순환",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "직원 M의 직속 부하는 N, N의 직속 부하는 P입니다. M은 결과에서 제외하되 부하 전체를 구하려면 첫 조회를 어디에서 시작할 수 있나요?",
    "answer": "상사 번호가 M인 직원 N부터 시작할 수 있습니다. 이어 N을 상사로 둔 P를 찾으면 M을 포함하지 않고 두 직원을 얻습니다."
  }
}
---

최상위 폴더 A 아래에 B와 C가 있고 B 안에 D가 있습니다. 각 폴더는 자기 번호와 부모 번호를 저장합니다. 한 폴더가 둘 이상의 부모를 갖지 않고 순환도 없다고 가정합니다.

WITH RECURSIVE의 첫 조회에서 A를 깊이 0으로 둡니다. 이어지는 조회는 직전 단계의 번호를 부모로 갖는 행을 골라 깊이에 1을 더합니다.

첫 반복에는 B와 C가 깊이 1로, 다음에는 D가 깊이 2로 나옵니다. D 아래에 행이 없으므로 다음 작업 대상이 비어 끝납니다. 출력 순서를 보장하려면 깊이와 번호로 별도 정렬합니다.

부모 번호가 잘못돼 A가 D의 자식이 됐다면 A에 다시 닿습니다. 같은 이름도 깊이는 매번 달라져 전체 행 중복 제거만으로는 충분하지 않습니다. 방문한 번호를 경로에 기록해 재방문을 막는 방법이 있습니다.
