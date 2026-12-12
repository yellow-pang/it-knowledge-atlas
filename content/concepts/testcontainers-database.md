---
{
  "id": "testcontainers-database",
  "name": "Testcontainers를 이용한 DB 테스트",
  "aliases": [
    "Testcontainers",
    "테스트 컨테이너",
    "Database Integration Testing"
  ],
  "tags": [
    "PostgreSQL",
    "통합 테스트",
    "고유 제약"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "Testcontainers는 테스트에 필요한 데이터베이스 같은 프로그램을 별도의 컨테이너로 실행하고 테스트 코드에서 연결해 쓸 수 있게 하는 도구입니다.",
  "summary": "저장 함수가 호출되었다는 기록만으로 데이터베이스의 중복 방지 규칙까지 확인할 수는 없습니다. 테스트용 데이터베이스에 같은 제약을 적용하고 실제 삽입 결과와 남은 행을 살펴봅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "integration-test"
    },
    {
      "type": "prerequisite",
      "id": "container"
    },
    {
      "type": "related",
      "id": "primary-key"
    },
    {
      "type": "compare",
      "id": "jest-mock-function"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Testcontainers for NodeJS · PostgreSQL",
      "url": "https://node.testcontainers.org/modules/postgresql/",
      "checked": "2026-12-12",
      "scope": "PostgreSqlContainer 실행, getConnectionUri로 테스트 클라이언트 연결 및 데이터 확인"
    },
    {
      "title": "PostgreSQL 19 · Constraints",
      "url": "https://www.postgresql.org/docs/19/ddl-constraints.html",
      "checked": "2026-12-12",
      "scope": "5.5.3 Unique Constraints의 단일·복합 열 고유성 및 NULL 처리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 원고와 회상 과제를 작성하고 근거를 대조함. 사람의 독립 검토 전.",
  "recall": {
    "question": "빈 테스트 DB에서 회원 번호와 책 번호의 조합에 고유 제약이 있습니다. 두 열은 모두 필수이고 각 삽입은 독립적으로 처리합니다. (7, 3), (7, 3), (8, 3)을 순서대로 넣을 때 무엇이 실패하고 몇 행이 남나요? 컨테이너만 시작해도 이 규칙을 확인할 수 있을까요?",
    "answer": "두 번째 삽입은 (7, 3)이 중복되어 실패합니다. (8, 3)은 회원이 달라 성공하므로 두 행이 남습니다. 테스트용 DB에 실제 테이블과 제약을 만들고 앱이 그 DB에 연결됐는지 확인해야 합니다."
  }
}
---

한 회원이 한 책에 즐겨찾기 표시를 하나만 남길 수 있다고 합시다. 앱은 중복 표시를 거절한다고 설명하지만 데이터베이스에도 그 규칙이 적용되어 있는지 확인하고 싶습니다.

Node.js용 Testcontainers에서 테스트 전용 PostgreSQL 컨테이너를 시작합니다. getConnectionUri로 방금 시작한 데이터베이스의 연결 주소를 받아 테스트 클라이언트에 넘깁니다. 실제 사용자 기록 대신 예시 회원과 책을 준비합니다.

테스트에도 서비스가 사용하는 테이블 생성 절차를 적용합니다. 회원 번호와 책 번호를 필수로 지정하고 두 열의 조합을 고유하게 만듭니다. 각각의 번호는 다른 조합에서 다시 나와도 됩니다.

회원 4번의 책 9번 표시를 저장한 뒤 같은 조합으로 별도 삽입을 시도하면 고유 제약 위반이 발생해야 합니다. 회원 5번의 책 9번 표시까지 넣어 두 행이 남는지도 확인하면 책 번호만 고유하게 만든 실수도 찾을 수 있습니다.

컨테이너가 정상적으로 시작된 것만으로는 이 규칙을 검사하지 못합니다. 실제로 적용한 테이블 정의와 중복 시의 오류 종류, 마지막 조회 결과를 함께 확인합니다.
