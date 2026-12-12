---
{
  "id": "sql-self-join",
  "name": "같은 표를 연결하는 자체 조인",
  "aliases": [
    "Self Join",
    "셀프 조인"
  ],
  "tags": [
    "상하 관계",
    "표 별칭"
  ],
  "domains": [
    "database"
  ],
  "definition": "자체 조인은 한 표를 서로 다른 역할로 두 번 이상 참조해 그 안의 행들을 연결하는 방법입니다.",
  "summary": "직원과 팀장이 같은 직원 표에 있습니다. 누가 지시를 받고 누가 지시하는지 별칭으로 구분하면 연결 조건을 반대로 쓰는 실수를 줄일 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-join"
    },
    {
      "type": "related",
      "id": "foreign-key"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/queries-table-expressions.html",
      "title": "PostgreSQL 18 · Table Expressions",
      "scope": "같은 표를 두 번 사용할 때의 별칭과 왼쪽 외부 조인",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "댓글 표에서 원댓글과 답글을 모두 보여 주고 답글 옆에 부모 댓글을 표시합니다. 어떤 열을 연결하고 어떤 행을 보존해야 할까요?",
    "answer": "현재 댓글의 부모 번호를 부모 역할의 댓글 번호에 맞춥니다. 현재 댓글 쪽을 왼쪽에 두고 외부 조인해야 부모가 없는 원댓글도 남습니다."
  }
}
---

직원 표 staff에 직원 번호 id, 이름, 팀장 번호 leader_id가 있습니다. 민지의 번호는 7이고 팀장 번호는 3입니다. 3번 행의 이름은 준호입니다.

FROM staff AS member LEFT JOIN staff AS leader ON member.leader_id = leader.id로 연결합니다. 왼쪽에서는 민지의 팀장 번호 3을 읽고 오른쪽에서는 직원 번호 3의 이름을 찾습니다.

준호 본인에게는 팀장이 없다고 가정합니다. 준호가 왼쪽 직원으로 나올 때는 오른쪽에 맞는 행이 없어서 팀장 이름이 NULL입니다. 내부 조인이라면 준호의 직원 행이 결과에서 사라집니다.

한 번 연결해 얻은 것은 직속 팀장입니다. 조직도에서 몇 단계를 더 올라가야 하는지 모른다면 반복적인 탐색이 필요합니다.
