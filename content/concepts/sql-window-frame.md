---
{
  "id": "sql-window-frame",
  "name": "윈도 프레임과 이동 합계",
  "aliases": [
    "Window Frame",
    "ROWS BETWEEN"
  ],
  "tags": [
    "이동 합계",
    "누적 합계"
  ],
  "domains": [
    "database"
  ],
  "definition": "윈도 프레임은 현재 행을 기준으로 같은 파티션 안에서 계산 대상이 되는 행들의 범위입니다.",
  "summary": "전체 판매 내역을 그대로 보여 주면서 최근 세 거래의 합을 표시할 수 있습니다. 파티션은 대상 집단을 정하고 프레임은 그 안에서 움직이는 계산 범위를 정합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-window-function"
    },
    {
      "type": "related",
      "id": "sql-lag"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/sql-expressions.html#SYNTAX-WINDOW-FUNCTIONS",
      "title": "PostgreSQL 18 · Window Function Calls",
      "scope": "ROWS의 상대 행 경계와 CURRENT ROW, 기본 RANGE의 동점 범위",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "방문 수가 3, 4, 8, 2입니다. 현재 행과 직전 한 행만 평균 내면 첫 행과 마지막 행의 평균은 얼마인가요?",
    "answer": "첫 행에는 3만 있어 3이고 마지막 행은 8과 2의 평균인 5입니다. 존재하지 않는 앞 행을 0으로 채우지 않습니다."
  }
}
---

한 계좌에 순서대로 2천 원, 5천 원, 1천 원, 4천 원이 입금됐습니다. 거래 번호가 증가하고 중복되지 않으며 조회 결과에는 입금만 있습니다.

SUM(amount) OVER (ORDER BY id ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)는 앞의 두 행부터 지금 행까지 더합니다. 첫 행은 앞에 행이 없어 2천 원입니다. 둘째는 7천 원, 셋째는 8천 원입니다.

넷째에 이르면 첫 입금은 범위에서 빠집니다. 나머지 세 금액의 합은 1만 원입니다. 시간 간격이 벌어져도 이 계산은 세 거래를 기준으로 합니다.

정렬만 넣고 프레임을 생략하면 PostgreSQL은 기본적으로 처음부터 현재와 정렬값이 같은 마지막 행까지 포함합니다. 최근 세 건을 원할 때는 경계를 명시합니다.
