---
{
  "id": "object-prototype",
  "name": "프로토타입 패턴",
  "aliases": [
    "Prototype Pattern"
  ],
  "tags": [
    "생성 패턴"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "프로토타입 패턴은 준비된 객체에 복제를 요청해 새 객체를 만드는 방식입니다.",
  "summary": "복사하는 쪽이 내부 구성까지 알아야 하는 부담을 줄입니다. 중첩된 데이터 중 무엇을 공유하고 무엇을 독립시킬지 정해야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "information-hiding"
    },
    {
      "type": "related",
      "id": "js-object-spread"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Prototype",
      "url": "https://refactoring.guru/design-patterns/prototype",
      "checked": "2026-12-12",
      "scope": "기존 객체를 통한 복제"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "복사한 문서를 고치자 원문의 메모도 바뀌었습니다. 문서 객체가 서로 다르다는 검사 외에 무엇을 봐야 하나요?",
    "answer": "내부 메모와 그 목록이 같은 객체를 참조하는지 확인합니다. 메모를 독립적으로 수정해야 한다면 그 부분도 복제합니다."
  }
}
---

편집기에서 제목과 색, 여백을 조절한 도형을 여러 개 더 만들고 싶습니다. 도형의 종류가 많고 일부 설정은 밖에서 직접 읽을 수 없습니다. 복사 도구가 각 종류의 생성법을 모두 알면 새 도형마다 고쳐야 합니다.

각 도형에 복제 기능을 둡니다. 복사 도구는 선택한 도형에 복제를 요청한 뒤 새 도형의 위치만 바꿉니다. 구체적인 설정을 옮기는 일은 원본이 맡습니다.

복제한 도형에서 꼭짓점을 움직였더니 원본도 바뀐다면 좌표 목록을 공유했을 수 있습니다. 복제본에서 편집할 값은 독립시키고 변경할 수 없는 글꼴 자원은 공유하는 등 기준을 정합니다.
