---
{
  "id": "sql-lag",
  "name": "LAG와 직전 관측값",
  "aliases": [
    "LAG",
    "LEAD"
  ],
  "tags": [
    "전기 대비",
    "이전 행"
  ],
  "domains": [
    "database"
  ],
  "definition": "LAG는 같은 구간 안에서 정렬 순서상 지정한 행 수만큼 앞에 있는 값을 가져오는 윈도 함수입니다.",
  "summary": "어제와 비교하려던 수치가 사실은 금요일과 월요일의 차이일 수 있습니다. 이 함수는 시간 간격 대신 행 사이의 거리를 사용합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-window-function"
    },
    {
      "type": "related",
      "id": "sql-window-ranking"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/functions-window.html",
      "title": "PostgreSQL 18 · Window Functions",
      "scope": "파티션 내 상대적 위치의 값과 대상 행이 없을 때의 기본값",
      "checked": "2026-12-12"
    },
    {
      "title": "PostgreSQL 18 · Window Functions Tutorial",
      "url": "https://www.postgresql.org/docs/18/tutorial-window.html",
      "scope": "WHERE 필터와 윈도 계산의 순서, 바깥 조회의 역할",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "각 거래 뒤의 잔액이 기록된 표에서 계좌별로 입금 직전 잔액을 구합니다. 거래 시각이 같을 때는 거래 번호가 실제 순서를 나타냅니다. 어떤 순서로 정렬하고 입금만 골라야 할까요?",
    "answer": "계좌별로 모든 입출금을 거래 시각과 거래 번호 순으로 정렬해 LAG로 직전 잔액을 구합니다. 그다음 바깥 조회에서 입금만 남깁니다. 먼저 WHERE로 입금만 고르면 중간 출금이 빠져 직전 입금의 잔액이 나옵니다."
  }
}
---

서점 A의 재고를 1일에 20권, 2일에 17권, 5일에 22권으로 기록했습니다. 각 날짜에는 한 행만 있고 3일과 4일은 조사하지 않았습니다.

LAG(stock) OVER (PARTITION BY store ORDER BY day)는 서점별로 행을 나눈 뒤 하루씩이 아니라 한 행씩 거슬러 올라갑니다. 5일 행에서 얻는 값은 2일의 17입니다.

현재 재고에서 그 값을 빼면 5권이 늘었습니다. 사흘에 걸친 순변화입니다. 전날과의 변화량만 표시한다면 직전 행의 날짜도 가져와 날짜 차이가 1인지 확인합니다.

1일에는 앞 행이 없어 기본 결과가 NULL입니다. 첫 재고가 전부 입고량이었다는 근거가 없으므로 이전 재고를 임의로 0으로 놓으면 변화량을 과장합니다.
