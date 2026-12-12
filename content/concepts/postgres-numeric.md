---
{
  "id": "postgres-numeric",
  "name": "고정 소수 자릿수와 NUMERIC",
  "aliases": [
    "NUMERIC",
    "DECIMAL"
  ],
  "tags": [
    "정밀도",
    "스케일"
  ],
  "domains": [
    "database"
  ],
  "definition": "PostgreSQL의 NUMERIC은 십진수 값을 정확히 표현할 수 있고 저장할 유효 자릿수와 소수 자릿수를 지정할 수 있는 자료형입니다.",
  "summary": "정확한 자료형도 열에 허용된 소수 자릿수가 부족하면 반올림합니다. 가장 큰 입력값을 시험할 때는 반올림으로 정수부가 한 자리 늘어나는 경우도 넣습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-table"
    },
    {
      "type": "related",
      "id": "floating-point"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/datatype-numeric.html",
      "title": "PostgreSQL 18 · Numeric Types",
      "scope": "정밀도와 스케일의 정의 및 반올림 뒤 정수부 허용 범위",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "NUMERIC(4, 1)에 75.24와 999.96을 넣으면 각각 어떻게 될까요?",
    "answer": "첫 값은 75.2가 됩니다. 둘째는 1000.0으로 반올림돼 정수부가 네 자리가 되므로 저장에 실패합니다."
  }
}
---

연구실에서 시료 무게를 그램으로 적습니다. NUMERIC(5, 2)에서 5는 전체 정밀도, 2는 소수점 오른쪽 자릿수입니다. 이 선언에서는 정수부에 세 자리를 쓸 수 있습니다. 음수 부호와 소수점 자체는 세지 않습니다.

12.346을 넣으면 소수 둘째 자리까지 반올림해 12.35가 저장됩니다. 이후 조회 화면에 세 자리로 표시하더라도 이미 사라진 원래 끝자리까지 알 수는 없습니다.

999.999는 반올림하면 1000.00입니다. 허용된 정수 세 자리를 넘어가므로 그 열에 저장할 수 없습니다.

측정 장치의 해상도와 저장 규칙을 구별합니다. 원본을 보존해야 하면 충분한 정밀도로 저장한 뒤 보고서에서 요구하는 단위에 맞춰 반올림합니다.
