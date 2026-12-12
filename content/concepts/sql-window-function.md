---
{
  "id": "sql-window-function",
  "name": "윈도 함수와 행별 집계",
  "aliases": [
    "Window Function",
    "윈도우 함수",
    "OVER",
    "PARTITION BY"
  ],
  "tags": [
    "창 함수",
    "SQL 분석 함수"
  ],
  "domains": [
    "database"
  ],
  "definition": "윈도 함수는 각 행에 대해 함께 살펴볼 행의 범위를 정하고 그 범위의 계산 결과를 현재 행에 붙이는 SQL 함수입니다.",
  "summary": "각 대출의 일수를 유지한 채 옆에 같은 회원의 평균 대출 일수를 표시할 수 있습니다. 회원별 요약과 개별 대출 내역을 한 번에 읽을 때 유용합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-aggregate"
    },
    {
      "type": "compare",
      "id": "sql-aggregate"
    },
    {
      "type": "related",
      "id": "sql-order-limit"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "PostgreSQL 18 · 3.5 Window Functions",
      "url": "https://www.postgresql.org/docs/18/tutorial-window.html",
      "checked": "2026-12-12",
      "scope": "PARTITION BY에 따른 행별 집계와 OVER 내부 ORDER BY의 기본 프레임"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 설명과 연습 예시를 작성하고 출처와 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "7번은 2일과 6일, 8번은 9일 동안 빌렸습니다. 회원별로 GROUP BY한 평균을 내면 몇 행일까요? 세 대출 행에 회원별 평균을 윈도 함수로 붙이면 각 행의 평균은 얼마일까요?",
    "answer": "GROUP BY는 회원 두 명에 대해 두 행을 냅니다. 회원별로만 범위를 나누는 윈도 함수는 세 행을 유지하고 7번의 두 행에 각각 4일, 8번의 행에 9일을 붙입니다."
  }
}
---

7번 회원이 빌린 두 권의 대출 기간은 2일과 6일이고 8번 회원은 한 권을 9일 동안 빌렸습니다. 회원별로 묶어 평균을 내면 7번은 4일, 8번은 9일입니다.

각 대출이 회원 평균보다 길었는지도 표시하고 싶습니다. 원래 세 행의 회원 번호와 일수 옆에 AVG(days) OVER (PARTITION BY member_id)를 추가합니다. PARTITION BY는 회원 번호가 같은 행끼리 계산 범위를 나눕니다.

7번의 첫 대출에는 2일 옆에 4일, 두 번째에는 6일 옆에 4일이 붙습니다. 평균보다 긴 대출은 6일짜리입니다. 8번의 9일은 자기 평균과 같습니다.

OVER 안에 정렬 조건을 넣으면 계산 범위가 달라질 수 있습니다. PostgreSQL에서 기본 설정으로 고유한 대출 번호 순으로 정렬하면 첫 행은 첫 행까지의 평균을 봅니다. 출력만 정렬하려면 OVER 바깥의 조회 끝에 ORDER BY를 둡니다.
