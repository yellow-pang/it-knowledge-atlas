---
{
  "id": "optional-nullable",
  "name": "필드 생략과 null",
  "aliases": [
    "Optional",
    "Nullable",
    "선택 필드",
    "널 허용"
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
  "definition": "필드 생략은 그 이름을 전송하지 않는 것이고 null은 필드에 값이 없음을 명시하는 별도의 데이터입니다.",
  "summary": "배송 메모를 그대로 둘 때와 지울 때 서버에 보낼 정보를 구별해 봅니다. 어떤 표현을 허용할지는 스키마에, 저장된 값을 어떻게 바꿀지는 수정 규칙에 적습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "runtime-validation"
    },
    {
      "type": "related",
      "id": "sql-null"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Zod · Defining schemas",
      "url": "https://zod.dev/api",
      "checked": "2026-12-12",
      "scope": "optional과 nullable의 허용 범위, 객체 속성의 기본 필수 여부"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 공식 문서와 공개 구현을 참고해 설명과 연습 문제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "프로필 사진 주소를 생략하면 유지하고 null이면 삭제합니다. 문자열에 nullable만 붙이면 두 요청을 모두 받을 수 있나요? 빈 문자열도 자동으로 삭제되나요?",
    "answer": "nullable만으로는 생략을 받을 수 없어 optional도 필요합니다. 빈 문자열은 문자열로 통과하며 이를 삭제로 해석하려면 별도 규칙이 필요합니다."
  },
  "comparisonTable": {
    "caption": "문자열 속성에 적용한 규칙별 입력 허용 여부",
    "columns": [
      "규칙",
      "생략",
      "null",
      "빈 문자열"
    ],
    "rows": [
      [
        "optional",
        "허용",
        "거절",
        "허용"
      ],
      [
        "nullable",
        "거절",
        "허용",
        "허용"
      ],
      [
        "두 규칙 조합",
        "허용",
        "허용",
        "허용"
      ]
    ]
  }
}
---

기존 배송 메모가 ‘경비실’입니다. 수정 요청에서 memo를 생략하면 유지하고 null을 보내면 지우며 문자열을 보내면 바꾸기로 합의했습니다. 이 동작은 이 서비스에서 정한 약속입니다.

Zod 4로 객체를 검사할 때 memo에 z.string().optional()을 선언하면 {}가 통과합니다. 그러나 {"memo": null}은 거절됩니다. optional은 속성이 없거나 값이 undefined인 경우를 허용합니다.

반대로 z.string().nullable()만 쓰면 명시한 null은 통과하지만 빈 객체는 필수 속성이 없어 실패합니다. 두 경우를 모두 받으려면 z.string().nullable().optional()처럼 조합합니다.

검증 뒤에는 메모가 실제로 들어왔는지부터 확인합니다. 빈 문자열도 문자열이므로 빈 문자열과 null을 똑같이 처리할지는 별도로 정합니다.
