---
{
  "id": "object-facade",
  "name": "퍼사드 패턴",
  "aliases": [
    "Facade Pattern"
  ],
  "tags": [
    "구조 패턴"
  ],
  "domains": [
    "software-engineering"
  ],
  "definition": "퍼사드는 여러 하위 구성 요소를 이용하는 복잡한 절차에 단순한 진입점을 제공합니다.",
  "summary": "사용자가 자주 수행하는 작업을 기준으로 인터페이스를 설계합니다. 필요한 경우 세부 기능은 여전히 별도로 사용할 수 있습니다.",
  "relations": [
    {
      "type": "prerequisite",
      "id": "information-hiding"
    },
    {
      "type": "compare",
      "id": "object-adapter"
    }
  ],
  "examAreaIds": [],
  "sources": [
    {
      "title": "Facade",
      "url": "https://refactoring.guru/design-patterns/facade",
      "checked": "2026-12-12",
      "scope": "복잡한 하위 시스템의 진입점"
    }
  ],
  "verification": "needs_review",
  "aiAssistance": "AI가 출처와 대조하며 설명과 연습 문답을 작성함. 사람 검토 전.",
  "recall": {
    "question": "세 모듈의 호출 순서가 여러 화면에 복제돼 있습니다. 개별 모듈의 규약은 서로 맞습니다. 어떤 점을 단순화할까요?",
    "answer": "자주 쓰는 절차를 하나의 작업으로 노출합니다. 각 화면이 모듈 호출 순서와 준비 과정을 반복해서 알 필요가 없어집니다."
  }
}
---

강의 화면 세 곳에서 수료증을 만듭니다. 수료 여부를 확인하고 이름을 불러와 서식을 채운 다음 PDF를 생성합니다. 페이지마다 이 순서를 직접 구현했더니 한 화면에서만 확인 절차가 빠졌습니다.

수강 번호를 받아 수료증을 발급하는 진입점을 둡니다. 내부에서 필요한 서비스를 순서대로 호출하고 발급 불가 사유나 완성된 파일을 반환합니다. 화면은 서식 도구의 준비 순서까지 알 필요가 없습니다.

서식 편집 화면은 여전히 세부 도구를 직접 쓸 수 있습니다. 서로 무관한 강의 검색과 환불 기능까지 한 클래스에 계속 모으면 변경 이유가 늘어나므로 제공하려는 작업의 범위를 정합니다.
