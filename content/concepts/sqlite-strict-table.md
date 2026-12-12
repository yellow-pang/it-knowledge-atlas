---
{
  "id": "sqlite-strict-table",
  "name": "SQLite STRICT 테이블",
  "aliases": [
    "SQLite STRICT Tables",
    "엄격 테이블"
  ],
  "tags": [
    "SQLite",
    "자료형"
  ],
  "domains": [
    "database"
  ],
  "definition": "SQLite의 STRICT 테이블은 열에 선언한 자료형으로 값을 손실 없이 바꿀 수 없으면 일반적으로 저장을 거부하는 테이블입니다.",
  "summary": "정수 열에 문자로 적은 숫자가 항상 거부되지는 않습니다. 자료형 검사를 통과하는 일과 실제 업무에서 유효한 값인지 확인하는 일도 구별합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "sqlite-type-affinity"
    },
    {
      "type": "related",
      "id": "check-constraint"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://sqlite.org/stricttables.html",
      "title": "SQLite · stricttables",
      "scope": "STRICT의 허용 자료형과 손실 없는 변환 및 ANY 열의 예외",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "정수형 열에 문자열 001을 보냈는데 숫자 1이 남았습니다. 입력이 세 글자였는지도 검사해야 한다면 어떤 점을 바꿀까요?",
    "answer": "정수 변환 뒤에는 자릿수 정보가 없습니다. 원문을 문자열로 보존하고 길이와 허용 문자를 별도 검사한 뒤 계산용 숫자를 만들면 됩니다."
  }
}
---

판매 수량을 INTEGER로 선언한 STRICT 테이블에 문자열 '12'를 전달했습니다. 정수 12로 손실 없이 변환할 수 있어 저장됩니다. '열두 개'는 같은 방식으로 바꿀 수 없어 자료형 제약 오류가 납니다.

한편 -3도 정수입니다. 판매 수량이 양수여야 한다면 STRICT만으로는 부족합니다. 양수 조건을 검사하는 CHECK와 값 누락을 막는 NOT NULL을 목적에 맞게 추가합니다.

STRICT 테이블에는 허용하는 자료형 이름의 목록이 있습니다. 다른 데이터베이스에서 쓰던 이름을 그대로 옮기기 전에 지원 여부를 확인합니다.

여러 종류의 원본 값을 의도적으로 보관해야 한다면 ANY로 선언한 열을 사용할 수 있습니다. STRICT의 ANY 열은 숫자처럼 보이는 문자열도 자동으로 숫자로 바꾸지 않고 입력 상태를 보존합니다.
