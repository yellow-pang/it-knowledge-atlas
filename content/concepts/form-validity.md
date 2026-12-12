---
{
  "id": "form-validity",
  "name": "입력값의 유효성 상태",
  "aliases": [
    "ValidityState"
  ],
  "tags": [
    "폼 검증"
  ],
  "domains": [
    "web-development"
  ],
  "definition": "ValidityState는 현재 입력이 어떤 제약을 어겼는지를 여러 참거짓 값으로 알려 주는 객체입니다.",
  "summary": "전체 통과 여부는 valid로 확인합니다. 어떤 이유로 실패했는지에 따라 사용자가 바로 고칠 수 있는 안내를 제시합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "html-step"
    },
    {
      "type": "prerequisite",
      "id": "html-required"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "ValidityState - Web APIs | MDN",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/ValidityState",
      "checked": "2026-12-12",
      "scope": "입력 제약별 오류 플래그"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "같은 입력란에 9를 넣으면 범위와 간격 가운데 무엇이 어긋나나요?",
    "answer": "두 조건을 모두 어깁니다. 8보다 크고 2에서 두 명씩 늘린 값에도 속하지 않아 두 오류가 함께 나타납니다."
  }
}
---

예약 인원은 필수이고 2명에서 8명까지 두 명 단위입니다. 숫자 입력란에 required, min=2, max=8, step=2를 지정했습니다. 비워 두거나 3명 또는 10명을 쓰면 모두 통과하지 못합니다.

빈칸은 valueMissing이 참입니다. 3은 범위에 있지만 허용한 간격에 맞지 않아 stepMismatch가 참입니다. 10은 짝수여도 상한을 넘어서 rangeOverflow가 참입니다.

세 경우에 ‘숫자를 입력하세요’만 보여 주면 3을 쓴 사람은 이유를 모릅니다. 여러 조건에 동시에 걸릴 수도 있으므로 어떤 제약부터 안내할지 정해 둡니다.
