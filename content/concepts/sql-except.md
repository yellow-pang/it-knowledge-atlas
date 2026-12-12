---
{
  "id": "sql-except",
  "name": "EXCEPT와 누락된 행",
  "aliases": [
    "EXCEPT",
    "EXCEPT ALL"
  ],
  "tags": [
    "차집합",
    "누락 대조"
  ],
  "domains": [
    "database"
  ],
  "definition": "EXCEPT는 왼쪽 조회 결과에서 오른쪽 결과에 나타나는 행을 제외하는 SQL 연산입니다.",
  "summary": "신청하고도 입장하지 않은 사람을 찾을 때는 신청 명단이 왼쪽입니다. 두 명단의 순서를 바꾸면 신청 없이 입장한 사람을 찾게 됩니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-union"
    },
    {
      "type": "compare",
      "id": "sql-intersect"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/queries-union.html",
      "title": "PostgreSQL 18 · Combining Queries",
      "scope": "왼쪽 결과에서 오른쪽 결과를 제외하는 방향과 중복 처리",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "배송 예정 상품이 X, X, Y이고 실제 발송은 X, Z입니다. 예정에서 발송을 빼면 EXCEPT와 EXCEPT ALL은 각각 무엇을 남기나요?",
    "answer": "EXCEPT는 Y만 남깁니다. EXCEPT ALL은 X 한 행과 Y 한 행을 남깁니다. 예정에 없는 Z는 두 결과에 모두 나오지 않습니다."
  }
}
---

박물관의 예약 번호가 10, 20, 30이고 실제 입장 기록에는 20, 30, 40이 있습니다. 예약 번호만 뽑아 예약 쪽에서 입장 쪽을 빼면 10이 남습니다. 거꾸로 빼면 현장 입장일 수 있는 40이 남습니다.

발급한 식권과 사용한 식권을 회원별로 대조한다면 횟수도 중요합니다. 10번에게 세 장을 발급하고 한 장을 썼을 때 EXCEPT는 양쪽에 10이 있으니 한 행도 남기지 않습니다.

EXCEPT ALL은 세 번 중 한 번을 빼고 10 두 행을 남깁니다. 이 결과로 남은 장수는 알 수 있지만 어느 식권을 썼는지까지 알 수는 없습니다. 개별 식권을 구별하려면 고유한 발급 번호도 필요합니다.
