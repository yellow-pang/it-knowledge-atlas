---
{
  "id": "runtime-validation",
  "name": "실행 시 입력 검증",
  "aliases": [
    "Runtime Validation",
    "런타임 검증",
    "safeParse"
  ],
  "tags": [
    "Star 실습",
    "스타 실습",
    "colinhacks/zod",
    "Zod"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "실행 시 입력 검증은 프로그램이 실제로 받은 값이 미리 정한 구조와 조건에 맞는지 검사하는 과정입니다.",
  "summary": "입력창에 2라고 보이더라도 프로그램이 받은 값은 문자열일 수 있습니다. 저장 전에 어떤 값이 들어왔는지 확인하고 검사를 통과한 결과만 다음 단계로 보냅니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "api-request-body"
    },
    {
      "type": "related",
      "id": "typescript-no-emit"
    },
    {
      "type": "related",
      "id": "boundary-value-analysis"
    },
    {
      "type": "related",
      "id": "data-type-conversion"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Zod · Basic usage",
      "url": "https://zod.dev/basics",
      "checked": "2026-12-12",
      "scope": "스키마 선언과 safeParse 성공·실패 결과"
    },
    {
      "title": "Zod · Defining schemas",
      "url": "https://zod.dev/api",
      "checked": "2026-12-12",
      "scope": "숫자 스키마와 양수·정수 조건"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 공식 문서와 공개 구현을 참고해 설명과 연습 문제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "양의 정수로 대출 기간을 받습니다. 3, \"3\", 1.5를 각각 변환 없이 검사하면 어떤 값이 통과하나요? 성공한 뒤 계산에 쓸 값은 어디에 있나요?",
    "answer": "숫자 3만 통과합니다. 문자열 \"3\"은 숫자가 아니며 1.5는 정수가 아닙니다. safeParse 결과의 success가 참이면 data를 사용합니다."
  }
}
---

신청서 한 장에 좌석 수를 넣습니다. 숫자 2와 따옴표로 감싼 "2"는 사람이 보기에는 같아도 프로그램에서는 각각 숫자와 문자열입니다.

Zod 4의 z.int().positive()는 양의 정수를 받도록 정한 규칙입니다. 이 규칙에 safeParse(2)를 호출하면 결과의 success가 참이고 data에 숫자 2가 들어 있습니다. 이 값으로 금액을 계산할 수 있습니다.

같은 규칙에 문자열 "2"를 보내면 숫자 검사를 통과하지 못합니다. 이번에는 success가 거짓이고 error에서 이유를 찾을 수 있습니다. 이 선언에는 문자열을 숫자로 변환하는 단계가 없습니다.

숫자 0이라면 자료형은 맞지만 양수라는 조건을 어깁니다. 두 실패를 구별하면 사용자에게 숫자 입력을 요청할지, 수량이 한 개 이상이어야 한다고 안내할지 결정하기 쉽습니다.
