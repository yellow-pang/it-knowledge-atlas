---
{
  "id": "api-response-model",
  "name": "API 응답 모델과 필드 선택",
  "aliases": [
    "Response Model",
    "응답 스키마",
    "response_model"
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
  "definition": "응답 모델은 서버가 처리 결과를 어떤 필드와 자료형으로 클라이언트에 보낼지 정하는 규칙입니다.",
  "summary": "DB 행에 내부 정보가 섞여 있어도 화면에는 필요한 필드만 보낼 수 있습니다. 조회할 열을 줄이는 일과 응답의 모양을 검사하는 일은 서로 다른 단계입니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "api-request-body"
    },
    {
      "type": "related",
      "id": "sql-select"
    },
    {
      "type": "related",
      "id": "authorization"
    },
    {
      "type": "related",
      "id": "confidentiality"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "FastAPI · Response Model",
      "url": "https://fastapi.tiangolo.com/tutorial/response-model/",
      "checked": "2026-12-12",
      "scope": "일반 반환값에 대한 응답 검증과 필드 필터링, response_model 적용 범위"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 공식 문서와 공개 구현을 참고해 설명과 연습 문제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "공지 한 건의 응답 모델에 필수 필드 id와 title 두 개만 선언했습니다. 반환하는 딕셔너리에 body가 추가된 경우와 title이 빠진 경우를 비교하세요. 본문을 DB에서 읽는 비용까지 줄이려면 어디를 고쳐야 하나요?",
    "answer": "기본 응답 모델은 여분의 body를 제외합니다. 필수 title이 없으면 응답 검증이 실패합니다. 본문 읽기 비용을 줄이려면 조회에서 id와 title만 선택합니다."
  },
  "comparisonTable": {
    "caption": "신청 한 건을 처리하는 단계",
    "columns": [
      "단계",
      "이 예에서 확인할 내용"
    ],
    "rows": [
      [
        "DB 조회",
        "어떤 행과 열을 읽었는가"
      ],
      [
        "응답 검증",
        "id와 seats를 만들 수 있는가"
      ],
      [
        "응답 전송",
        "두 필드만 보냈는가"
      ]
    ]
  }
}
---

내 신청 화면에는 신청 번호와 좌석 수가 필요합니다. 서버가 조회한 행에는 번호 7, 좌석 수 2, 내부 메모 ‘담당자 확인 중’이 함께 들어 있습니다.

FastAPI에서 응답 모델에 id와 seats 두 정수만 선언합니다. 함수가 세 필드를 담은 일반 딕셔너리를 반환하면 기본 설정의 응답 모델은 선언한 두 필드를 골라 {"id": 7, "seats": 2}로 보냅니다.

필수로 선언한 seats가 반환값에서 빠지면 이야기가 다릅니다. 서버가 약속한 응답을 만들 수 없는 상황이므로 반환값 검증이 실패합니다. 이때는 조회 결과와 필드 이름을 확인합니다.

내부 메모를 DB에서 이미 읽었다면 전송 단계에서 빼도 그 조회 비용은 들었습니다. 처음부터 두 열만 선택하고 신청을 읽을 권한도 별도로 확인합니다.
