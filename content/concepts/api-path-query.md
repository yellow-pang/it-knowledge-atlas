---
{
  "id": "api-path-query",
  "name": "API 경로 매개변수와 쿼리 매개변수",
  "aliases": [
    "Path Parameter",
    "Query Parameter",
    "경로 변수",
    "쿼리 문자열"
  ],
  "tags": [
    "Star 실습",
    "스타 실습",
    "fastapi/fastapi",
    "FastAPI"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "경로 매개변수는 주소의 경로에 들어가는 값이고 쿼리 매개변수는 물음표 뒤에 이름과 함께 전달하는 값입니다.",
  "summary": "강의 번호로 강의를 고르고 그 안에서 읽을 신청 목록의 크기를 지정해 봅니다. 한 주소에 두 종류의 값이 있어도 서버가 어떤 자리에 어떤 이름을 선언했는지 보면 구별할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "web-url"
    },
    {
      "type": "related",
      "id": "http-method"
    },
    {
      "type": "related",
      "id": "function-parameters-return"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "FastAPI · Path Parameters",
      "url": "https://fastapi.tiangolo.com/tutorial/path-params/",
      "checked": "2026-12-12",
      "scope": "경로 자리와 타입 선언, 정수 변환과 검증"
    },
    {
      "title": "FastAPI · Query Parameters",
      "url": "https://fastapi.tiangolo.com/tutorial/query-params/",
      "checked": "2026-12-12",
      "scope": "경로에 없는 단순 매개변수와 기본값 처리"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 공식 문서와 공개 구현을 참고해 설명과 연습 문제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "경로가 /books/{book_id}이고 book_id는 정수, page는 기본값이 1인 정수입니다. /books/8?page=3과 /books/8에서 함수가 받는 값은 각각 무엇인가요?",
    "answer": "두 요청의 book_id는 모두 정수 8입니다. 첫 요청의 page는 쿼리에서 읽은 3이고 두 번째는 기본값 1입니다."
  }
}
---

강의 7의 신청 내역을 두 건만 보려고 /courses/7/applications?limit=2를 요청합니다. 여기서 courses와 applications는 경로에 적힌 고정된 단어입니다.

FastAPI에 등록한 경로가 /courses/{course_id}/applications라면 중괄호 자리에 들어온 7을 course_id로 받습니다. 함수에서 course_id를 정수로 선언해 두면 문자열로 전송된 숫자를 정수로 바꿔 줍니다.

같은 함수에서 limit도 정수로 선언하고 기본값을 20으로 둡니다. 경로에 이 이름의 자리가 없으므로 쿼리에서 2를 읽습니다. 물음표 뒤를 통째로 생략하면 강의 번호는 7 그대로이고 limit만 20이 됩니다.

limit을 읽었다고 조회 건수가 저절로 줄어들지는 않습니다. 실제 목록을 만드는 코드에서 그 수만큼만 조회하도록 연결해야 합니다.
