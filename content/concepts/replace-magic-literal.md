---
{
  "id": "replace-magic-literal",
  "name": "매직 리터럴을 상수로 바꾸기",
  "aliases": [
    "Replace Magic Literal"
  ],
  "tags": [
    "리팩터링"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "매직 리터럴을 상수로 바꾸기는 맥락이 드러나지 않는 고정값에 업무상의 의미를 담은 이름을 붙이는 기법입니다.",
  "summary": "같은 숫자가 등장해도 서로 독립적으로 바뀌는 규칙이라면 따로 관리합니다. 단위가 있는 값은 이름에서 그 기준을 알 수 있게 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "refactoring"
    },
    {
      "type": "related",
      "id": "information-hiding"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Replace Magic Literal",
      "url": "https://refactoring.com/catalog/replaceMagicLiteral.html",
      "checked": "2026-12-12",
      "scope": "의미 있는 값의 명명"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "최대 예약 인원과 남은 좌석 경고 기준이 현재 모두 5입니다. 상수 하나로 합쳐도 될까요?",
    "answer": "두 값이 앞으로도 같은 이유로 함께 바뀌는지 봅니다. 정원 정책과 알림 정책이 독립적이라면 이름과 값을 따로 둡니다."
  }
}
---

로그인 안내를 30초 후 닫고 한 페이지에 검색 결과를 30개씩 표시합니다. 코드 여러 곳에 30이 보이자 공통 상수 하나로 바꾸었습니다. 이후 안내 시간을 줄였더니 목록의 항목 수도 줄었습니다.

같은 값이 우연히 쓰였을 뿐 변경 이유가 다릅니다. 안내 표시 시간과 페이지당 항목 수를 별도 이름으로 분리합니다. 시간은 초 단위인지 밀리초 단위인지 함께 밝혀 둡니다.

반대로 목록을 조회할 때와 다음 쪽의 시작 위치를 계산할 때 쓰는 페이지 크기는 같은 규칙입니다. 이 두 위치가 서로 다른 값을 쓰면 페이지 사이에서 항목이 빠지거나 중복될 수 있습니다.
