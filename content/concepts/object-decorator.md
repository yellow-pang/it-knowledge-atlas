---
{
  "id": "object-decorator",
  "name": "데코레이터 패턴",
  "aliases": [
    "Decorator Pattern"
  ],
  "tags": [
    "구조 패턴"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "데코레이터는 기존 객체와 같은 규약으로 요청을 받고 내부 객체에 일을 넘기면서 앞뒤에 동작을 덧붙입니다.",
  "summary": "필요한 기능을 여러 겹 조합할 수 있습니다. 감싸는 순서에 따라 각 단계가 보는 값이 달라집니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "coupling-and-cohesion"
    },
    {
      "type": "compare",
      "id": "object-proxy"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Decorator",
      "url": "https://refactoring.guru/design-patterns/decorator",
      "checked": "2026-12-12",
      "scope": "같은 인터페이스로 책임 추가"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "문자열 앞뒤 공백을 지운 다음의 길이가 필요합니다. 측정기를 어느 위치에 둘까요?",
    "answer": "공백 제거가 끝난 값을 받는 위치에 둡니다. 먼저 길이를 재면 제거할 공백까지 결과에 들어갑니다."
  }
}
---

글을 파일에 저장하는 기능에 압축과 바이트 수 측정을 선택적으로 붙이려 합니다. 압축만 할 때, 측정만 할 때, 둘 다 할 때마다 새 저장 클래스를 만들면 조합이 빠르게 늘어납니다.

같은 쓰기 기능을 제공하는 압축기와 측정기를 만듭니다. 각 객체는 자신이 맡은 동작을 수행하고 내부의 다음 객체에 쓰기를 맡깁니다. 마지막은 실제 파일 저장 객체입니다.

원본 1천 바이트가 400바이트로 줄었다면 압축기 앞의 측정기는 1천을, 뒤의 측정기는 400을 기록합니다. 같은 부품을 썼더라도 무엇을 재려는지에 따라 조립 순서를 바꿔야 합니다.
