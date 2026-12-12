---
{
  "id": "postgres-generate-series",
  "name": "연속 행을 만드는 generate_series",
  "aliases": [
    "generate_series"
  ],
  "tags": [
    "시계열 생성",
    "날짜 차원"
  ],
  "domains": [
    "database"
  ],
  "definition": "generate_series는 지정한 시작값에서 일정한 간격으로 이동하며 끝 경계를 넘기 전까지 값을 한 행씩 반환하는 PostgreSQL 함수입니다.",
  "summary": "자료가 들어온 날만 모으면 기록이 빠진 날은 보이지 않습니다. 먼저 기대하는 날짜를 모두 만든 다음 실제 기록을 연결해 공백을 찾습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-join"
    },
    {
      "type": "related",
      "id": "sql-cross-join"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/functions-srf.html",
      "title": "PostgreSQL 18 · Set Returning Functions",
      "scope": "시작값·종료값·간격에 따른 행 생성과 방향이 맞지 않는 경우",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "점검 순서를 generate_series(8, 1, -3)으로 만들면 어떤 값이 나오나요? 간격이 3이라면요?",
    "answer": "8, 5, 2가 나옵니다. 간격을 양수 3으로 바꾸면 시작값이 종료값보다 커서 행이 생성되지 않습니다."
  }
}
---

월초부터 일주일간 기기별 점검 결과를 제출합니다. 1일, 3일, 7일만 제출된 기기의 기록에서 누락된 날짜를 골라야 합니다.

SELECT d FROM generate_series(1, 7, 1) AS g(d)는 1부터 7까지 일곱 행을 만듭니다. 7에 정확히 닿으므로 마지막 값도 포함합니다. 제출 기록을 날짜별로 왼쪽 외부 조인한 뒤 제출 키가 NULL인 날을 찾으면 2일, 4일, 5일, 6일입니다.

간격이 4이면 1과 5만 나옵니다. 다음 값 9가 경계를 넘기 때문에 7을 억지로 추가하지 않습니다. 간격이 음수이면 큰 값에서 작은 값으로 진행합니다.

실제 월을 넘나드는 보고서에서는 일자 숫자만으로 다른 달의 같은 날을 구별할 수 없습니다. 기준일에 일수 차이를 더해 완전한 날짜로 맞춥니다.
