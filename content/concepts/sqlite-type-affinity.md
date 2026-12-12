---
{
  "id": "sqlite-type-affinity",
  "name": "SQLite의 자료형 선호도",
  "aliases": [
    "SQLite Type Affinity",
    "타입 친화성"
  ],
  "tags": [
    "SQLite",
    "자료형"
  ],
  "domains": [
    "database"
  ],
  "definition": "SQLite의 자료형 선호도는 값을 열에 저장할 때 선언한 자료형에 따라 어떤 종류의 값으로 바꾸려 하는지 정하는 규칙입니다.",
  "summary": "기본 테이블에서는 같은 열에 정수와 문자열이 함께 남을 수 있습니다. 숫자로 보이는 식별자가 원래 글자 모양을 유지하는지도 확인해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "database-table"
    },
    {
      "type": "related",
      "id": "csv-column-types"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "url": "https://sqlite.org/datatype3.html",
      "title": "SQLite · datatype3",
      "scope": "값의 저장 클래스와 열 선호도 및 NUMERIC과 TEXT의 저장 변환",
      "checked": "2026-12-12"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원자료와 대조해 설명·예시·회상 문답을 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "일반 SQLite 테이블의 물량 열을 INTEGER로 만들었습니다. 값에 확인중이라는 글자가 있다는 사실은 모순일까요?",
    "answer": "일반 테이블에서는 정수로 바뀌지 않는 문자열이 남을 수 있습니다. 저장 종류를 확인하고 숫자만 허용하려면 보다 엄격한 자료형 규칙이나 제약을 검토합니다."
  }
}
---

소포 코드 0007과 BOX가 입력됩니다. SQLite의 일반 테이블에서 열을 NUMERIC으로 선언하고 두 값을 문자열로 넣으면 0007은 정수 7로 저장될 수 있습니다. BOX는 숫자로 바꿀 수 없어 문자 그대로 남습니다.

저장된 값의 종류는 typeof 함수로 확인할 수 있습니다. 이 예에서는 같은 열에서도 한 행은 integer이고 다른 행은 text입니다. 선언한 열 이름만 읽어서는 모든 행의 저장 종류를 확정하기 어렵습니다.

앞자리 0까지 코드의 일부라면 TEXT 선호도인 열을 사용하고 처음부터 문자열 0007을 전달합니다. 이미 응용 프로그램에서 정수 7로 바꿨다면 원래 자릿수를 되살릴 수 없습니다.

기존 파일을 받아 분석할 때는 선언과 함께 실제 저장 종류별 건수를 확인합니다. 문자 코드와 숫자가 섞였는지 알면 다른 저장소로 옮길 때 변환 실패를 줄일 수 있습니다.
