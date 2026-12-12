---
{
  "id": "postgres-json-extraction",
  "name": "JSON 필드와 텍스트 추출",
  "aliases": [
    "JSONB",
    "JSON Operators"
  ],
  "tags": [
    "화살표 연산자",
    "문서 조회"
  ],
  "domains": [
    "database"
  ],
  "definition": "PostgreSQL에서 JSON의 일부를 꺼낼 때 ->는 JSON 구조를 유지하고 ->>는 결과를 텍스트로 돌려줍니다.",
  "summary": "배송지 객체 안에서 우편번호를 다시 찾으려면 중간 단계에 구조가 남아 있어야 합니다. 마지막에 숫자로 계산하려면 꺼낸 값의 자료형도 확인합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-table"
    },
    {
      "type": "prerequisite",
      "id": "sql-null"
    },
    {
      "type": "related",
      "id": "postgres-array"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://www.postgresql.org/docs/18/functions-json.html",
      "title": "PostgreSQL 18 · JSON Functions and Operators",
      "scope": "객체와 배열의 -> 및 ->> 반환 자료형과 경로 누락",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "장바구니의 두 번째 항목 가격을 텍스트로 가져옵니다. cart가 JSON 배열일 때 위치와 마지막 연산자는 무엇인가요?",
    "answer": "위치는 1이고 마지막 연산자는 ->>입니다. cart -> 1 ->> 'price'로 읽습니다. 숫자로 비교하려면 적절한 숫자 형으로 바꿉니다."
  }
}
---

주문 문서 doc에 배송지 객체와 품목 배열이 있습니다. 배송지 안의 code는 "01234"이고 품목 배열의 첫 항목 수량은 숫자 2입니다.

doc -> 'address' ->> 'code'는 배송지 객체를 먼저 얻은 뒤 우편번호를 텍스트로 읽습니다. 앞의 0도 남습니다. 중간부터 텍스트로 바꿨다면 다시 객체용 연산자를 바로 적용할 수 없습니다.

doc -> 'items' -> 0 ->> 'qty'로 얻은 결과는 텍스트 2입니다. JSON 배열의 첫 위치는 0입니다. 수량을 더할 때는 정수로 해석할 수 있는지 확인하고 형을 변환합니다.

키가 빠지면 추출 결과가 SQL의 NULL일 수 있습니다. 판매량 0과 누락된 자료는 의미가 다르므로 합산 전에 어떤 행이 빠지는지 살펴봅니다.
