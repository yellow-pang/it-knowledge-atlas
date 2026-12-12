---
{
  "id": "api-request-body",
  "name": "API 요청 본문 모델",
  "aliases": [
    "Request Body",
    "요청 스키마",
    "Pydantic 모델"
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
  "definition": "요청 본문 모델은 서버가 메시지 본문에서 받을 필드와 각 필드에 허용할 값의 형태를 선언한 규칙입니다.",
  "summary": "경로에서 신청 번호를 받고 본문에서 바꿀 내용을 읽을 수 있습니다. 필수 값이 있는지 확인하는 작업과 그 값으로 실제 신청이 가능한지 판단하는 작업을 구분합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "api-path-query"
    },
    {
      "type": "related",
      "id": "http-message"
    },
    {
      "type": "related",
      "id": "check-constraint"
    },
    {
      "type": "related",
      "id": "unique-constraint"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "FastAPI · Request Body",
      "url": "https://fastapi.tiangolo.com/tutorial/body/",
      "checked": "2026-12-12",
      "scope": "Pydantic 모델로 JSON 본문 읽기, 기본값과 필수 여부, 경로 매개변수와 함께 사용"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 공식 문서와 공개 구현을 참고해 설명과 연습 문제를 작성함. 사람의 독립 검토 전.",
  "recall": {
    "question": "배송 본문에 address는 기본값 없는 문자열, memo는 기본값이 빈 문자열입니다. 주소만 보낸 요청과 메모만 보낸 요청 중 어느 쪽이 검증을 통과하나요? 배송 가능 지역도 이 선언으로 판별되나요?",
    "answer": "주소만 보내면 memo에 빈 문자열이 들어갑니다. 메모만 보내면 필수 주소가 없어 실패합니다. 문자열 선언만으로 배송 가능 지역을 확인할 수 없으므로 지역 규칙과 대조해야 합니다."
  }
}
---

신청 번호 7의 좌석 수를 바꾸는 화면을 만듭니다. PUT /applications/7의 7은 수정할 신청을 가리킵니다. 변경할 수량과 요청 사항은 한 묶음의 JSON 데이터로 본문에 보냅니다.

FastAPI에서 Pydantic 모델에 seats는 기본값 없는 정수로, note는 기본값이 빈 문자열인 문자열로 선언합니다. 본문에 {"seats": 2}만 보내면 함수는 좌석 수 2와 비어 있는 요청 사항을 받습니다.

이번에는 {"note": "창가"}만 보냅니다. 필수인 seats가 빠져서 검증에 실패합니다. 기본 설정이라면 신청을 수정하는 함수까지 가지 않고 어떤 값이 빠졌는지 오류로 응답합니다.

좌석 수 2가 정수라는 사실과 두 자리가 남았다는 사실은 별개입니다. 잔여 좌석이 한 자리라면 저장할 때 현재 재고와 대조하는 규칙도 필요합니다.
