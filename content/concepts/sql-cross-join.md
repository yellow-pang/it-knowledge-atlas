---
{
  "id": "sql-cross-join",
  "name": "모든 조합을 만드는 교차 조인",
  "aliases": [
    "CROSS JOIN",
    "카티션 곱"
  ],
  "tags": [
    "데카르트 곱",
    "조합"
  ],
  "domains": [
    "database"
  ],
  "definition": "교차 조인은 한쪽의 각 행을 다른 쪽의 모든 행과 한 번씩 짝짓습니다.",
  "summary": "모든 지점과 날짜를 미리 조합하면 매출 기록이 없는 날도 달력에 표시할 수 있습니다. 조합을 만들기 전에는 입력 규모부터 계산합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sql-join"
    },
    {
      "type": "related",
      "id": "sql-aggregate"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/queries-table-expressions.html",
      "title": "PostgreSQL 18 · Table Expressions",
      "scope": "두 입력의 모든 행 쌍과 결과 행 수",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "상의 색상 세 행과 크기 네 행을 모두 조합한 뒤 포장 방법 두 행까지 교차 조인합니다. 한 가지 크기를 미리 빼면 몇 행이 줄어드나요?",
    "answer": "처음은 3×4×2로 24행입니다. 한 크기를 빼면 3×3×2로 18행이라 여섯 행이 줄어듭니다."
  }
}
---

서울과 부산 두 지점의 월요일부터 수요일까지 매출을 표시합니다. 매출 표에는 화요일 부산 거래가 한 건도 없습니다. 거래가 있는 행을 묶기만 하면 그 자리가 아예 사라집니다.

지점 두 행과 날짜 세 행을 CROSS JOIN으로 연결합니다. 서울에 세 날짜, 부산에 세 날짜가 붙어 여섯 행이 됩니다. 이 표를 왼쪽에 두고 지점과 날짜별로 합산한 매출을 외부 조인합니다.

누락된 부산 화요일도 행이 남습니다. 영업했지만 거래가 없었다고 확인했다면 그 자리를 0원으로 표시할 수 있습니다. 집계가 덜 끝난 경우에는 확인 중이라고 구별합니다.

지점 명단에 서울이 두 번 있다면 결과도 세 행 늘어납니다. 중복을 자동 제거하지 않으므로 기준 명단을 먼저 점검합니다.
