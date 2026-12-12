---
{
  "id": "unknown-object-keys",
  "name": "객체의 미등록 키 처리",
  "aliases": [
    "Unknown Keys",
    "strictObject",
    "looseObject"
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
  "definition": "미등록 키 처리 정책은 입력 객체에서 스키마에 선언하지 않은 속성을 발견했을 때 제거할지, 거절할지, 보존할지 정하는 규칙입니다.",
  "summary": "저장에 성공해도 사용자가 보낸 값이 사라질 수 있습니다. 입력에 있던 이름과 검증 후 남은 이름을 함께 봐야 어떤 정책이 적용됐는지 알 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "runtime-validation"
    },
    {
      "type": "related",
      "id": "optional-nullable"
    },
    {
      "type": "related",
      "id": "api-response-model"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Zod · Defining schemas",
      "url": "https://zod.dev/api",
      "checked": "2026-12-12",
      "scope": "기본 객체의 미등록 키 제거와 strictObject·looseObject 정책"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 공식 문서와 공개 구현을 참고해 설명과 연습 문제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "필수 숫자 id만 선언하고 {\"id\": 4, \"label\": \"새 글\"}을 검사합니다. 기본 객체와 엄격한 객체는 각각 어떤 결과를 내나요? id 대신 di만 보내면 기본 객체는 어떻게 되나요?",
    "answer": "기본 객체는 id만 남기고 엄격한 객체는 label 때문에 거절합니다. di만 있으면 필수 id가 빠졌으므로 기본 객체도 실패합니다."
  }
}
---

신청서에는 필수 숫자 seats와 선택 문자열 memo가 있습니다. 화면이 {"seats": 2, "mome": "창가"}를 보냈습니다. 메모 이름의 철자가 뒤바뀌었습니다.

Zod 4의 기본 z.object로 검사하면 필수 값이 있고 memo는 생략할 수 있으므로 검사는 성공합니다. 다만 선언하지 않은 mome는 결과에서 빠집니다. 검증한 결과만 저장한다면 창가라는 요청은 남지 않습니다.

같은 필드로 z.strictObject를 만들면 낯선 키가 있다는 오류가 납니다. 반면 z.looseObject는 그 키를 그대로 남깁니다. 남겨 둔 키를 자동으로 올바른 이름으로 고쳐 주지는 않습니다.

오타를 즉시 알려야 하는 화면이라면 예상하지 못한 키가 실패하는지 검사합니다. 다른 시스템의 추가 정보를 전달해야 한다면 보존할 항목과 사용처부터 정합니다.
