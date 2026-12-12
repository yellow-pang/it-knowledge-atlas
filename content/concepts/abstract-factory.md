---
{
  "id": "abstract-factory",
  "name": "추상 팩터리 패턴",
  "aliases": [
    "Abstract Factory"
  ],
  "tags": [
    "생성 패턴"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "추상 팩터리는 함께 사용해야 할 여러 종류의 객체를 일관된 제품군으로 생성할 수 있도록 공통 인터페이스를 제공합니다.",
  "summary": "생성할 대상이 여러 종류이고 조합에도 규칙이 있을 때 유용합니다. 한 제품군을 고르면 각 부품의 선택이 서로 맞아야 합니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "factory-method"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Abstract Factory",
      "url": "https://refactoring.guru/design-patterns/abstract-factory",
      "checked": "2026-12-12",
      "scope": "관련 제품군의 생성"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "두 운영체제에서 버튼과 메뉴를 함께 만들고 있습니다. 세 번째 운영체제를 지원하는 일과 모든 운영체제에 탭을 추가하는 일은 어떻게 다를까요?",
    "answer": "새 운영체제는 제품군을 하나 더 구현합니다. 탭 추가는 공통 생성 규약과 각 운영체제용 구현에 모두 영향을 줍니다."
  }
}
---

도표 편집기가 밝은 테마와 어두운 테마를 지원합니다. 배경은 어두운데 축의 글씨도 검정이면 읽을 수 없습니다. 화면마다 배경과 글자 색을 따로 고르면 조합이 쉽게 어긋납니다.

테마 팩터리에 배경, 축, 범례를 만드는 기능을 둡니다. 어두운 테마 팩터리는 세 가지 모두 어두운 배경에 어울리는 구현을 만듭니다. 편집기는 팩터리 하나를 받아 필요한 부품을 요청합니다.

새 테마를 도입할 때는 새 제품군을 공급하면 됩니다. 반대로 모든 테마에 툴팁이라는 새 종류의 부품을 추가하면 기존 팩터리들에도 생성 기능을 더해야 합니다. 어느 쪽이 자주 바뀌는지 따져 봅니다.
